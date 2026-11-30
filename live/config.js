// live/config.js — Chiral Mirror: Noether's Logic (v3.00)
// 29 Real IUPAC CIP Atom Types · 72 Audited Experiments across 7 Acts + Level 73 Endless Mode.

export const GAME_W = 1280;
export const GAME_H = 720;
export const CHIRAL_L = 'S';
export const CHIRAL_R = 'R';

export const COLORS = {
  BG: 0x020710, BG_PANEL: 0x061020, GRID: 0x0c1f33,
  CYAN: 0x00e5ff, CYAN_DIM: 0x007a8a, AMBER: 0xffab00, AMBER_DIM: 0x7a5200,
  VIOLET: 0xb388ff, VIOLET_DIM: 0x4a2f8a, GREEN_OK: 0x00e676, RED_ERR: 0xff1744,
  WHITE: 0xffffff, PANEL_BORDER: 0x1b334a, MIRROR_LINE: 0x335577,
  TEXT_BRIGHT: '#e8f4f8', TEXT_DIM: '#628399', TEXT_CYAN: '#00e5ff',
  TEXT_AMBER: '#ffab00', TEXT_VIOLET: '#b388ff', TEXT_GREEN: '#00e676',
  TEXT_RED: '#ff5252', TEXT_WHITE: '#ffffff',
};

export const ATOM_TYPES = {
  H:     { id: 0,  color: 0xeceff1, radius: 12, label: 'H',     name: 'Hydrogen',      hex: '#eceff1', cipRank: 10,  z: 1,  aVal: 0.0 },
  D:     { id: 1,  color: 0xb2ebf2, radius: 13, label: '²H(D)', name: 'Deuterium',     hex: '#b2ebf2', cipRank: 15,  z: 1,  aVal: 0.0 },
  CH3:   { id: 2,  color: 0x78909c, radius: 16, label: 'CH₃',   name: 'Methyl',        hex: '#78909c', cipRank: 60,  z: 6,  aVal: 7.3 },
  Et:    { id: 3,  color: 0x607d8b, radius: 16, label: 'Et',    name: 'Ethyl',         hex: '#607d8b', cipRank: 62,  z: 6,  aVal: 7.5 },
  C:     { id: 4,  color: 0x546e7a, radius: 17, label: 'R-C',   name: 'Alkyl Chain',   hex: '#546e7a', cipRank: 64,  z: 6,  aVal: 9.2 },
  CCH:   { id: 5,  color: 0x80cbc4, radius: 16, label: 'C≡CH',  name: 'Ethynyl',       hex: '#80cbc4', cipRank: 67,  z: 6,  aVal: 1.7 },
  Ph:    { id: 6,  color: 0xab47bc, radius: 18, label: 'Ph',    name: 'Phenyl',        hex: '#ab47bc', cipRank: 68,  z: 6,  aVal: 12.0 },
  CN:    { id: 7,  color: 0x26c6da, radius: 16, label: 'CN',    name: 'Cyano',         hex: '#26c6da', cipRank: 72,  z: 6,  aVal: 0.8 },
  CH2OH: { id: 8,  color: 0xff8a65, radius: 17, label: 'CH₂OH', name: 'Hydroxymethyl', hex: '#ff8a65', cipRank: 74,  z: 6,  aVal: 7.5 },
  CHO:   { id: 9,  color: 0xffca28, radius: 17, label: 'CHO',   name: 'Carbonyl',      hex: '#ffca28', cipRank: 76,  z: 6,  aVal: 3.3 },
  COOH:  { id: 10, color: 0xffa726, radius: 18, label: 'COOH',  name: 'Carboxyl',      hex: '#ffa726', cipRank: 78,  z: 6,  aVal: 5.7 },
  CF3:   { id: 11, color: 0x9ccc65, radius: 17, label: 'CF₃',   name: 'Trifluoromethyl',hex:'#9ccc65', cipRank: 79,  z: 6,  aVal: 10.0 },
  CH2SH: { id: 12, color: 0xc0ca33, radius: 18, label: 'CH₂SH', name: 'Thiomethyl',    hex: '#c0ca33', cipRank: 80,  z: 6,  aVal: 6.8 },
  NH2:   { id: 13, color: 0x42a5f5, radius: 17, label: 'NH₂',   name: 'Amino',         hex: '#42a5f5', cipRank: 85,  z: 7,  aVal: 5.9 },
  NO2:   { id: 14, color: 0x5c6bc0, radius: 17, label: 'NO₂',   name: 'Nitro',         hex: '#5c6bc0', cipRank: 88,  z: 7,  aVal: 4.6 },
  OH:    { id: 15, color: 0xef5350, radius: 17, label: 'OH',    name: 'Hydroxyl',      hex: '#ef5350', cipRank: 92,  z: 8,  aVal: 3.9 },
  OCH3:  { id: 16, color: 0xec407a, radius: 17, label: 'OCH₃',  name: 'Methoxy',       hex: '#ec407a', cipRank: 95,  z: 8,  aVal: 3.1 },
  F:     { id: 17, color: 0xaed581, radius: 15, label: 'F',     name: 'Fluoro',        hex: '#aed581', cipRank: 105, z: 9,  aVal: 0.6 },
  Mg2:   { id: 18, color: 0x4caf50, radius: 20, label: 'Mg²⁺',  name: 'Magnesium(II)', hex: '#4caf50', cipRank: 120, z: 12, isMetal: true, symbol: 'Mg' },
  SH:    { id: 19, color: 0xd4e157, radius: 17, label: 'SH',    name: 'Thiol',         hex: '#d4e157', cipRank: 160, z: 16, aVal: 3.8 },
  Cl:    { id: 20, color: 0x66bb6a, radius: 17, label: 'Cl',    name: 'Chloro',        hex: '#66bb6a', cipRank: 170, z: 17, aVal: 2.0 },
  Fe3:   { id: 21, color: 0xe65100, radius: 20, label: 'Fe³⁺',  name: 'Iron(III/II)',  hex: '#e65100', cipRank: 260, z: 26, isMetal: true, symbol: 'Fe' },
  Co3:   { id: 22, color: 0x7c4dff, radius: 20, label: 'Co³⁺',  name: 'Cobalt(III)',   hex: '#7c4dff', cipRank: 270, z: 27, isMetal: true, symbol: 'Co' },
  Cu2:   { id: 23, color: 0x00897b, radius: 20, label: 'Cu²⁺',  name: 'Copper(II/I)',  hex: '#00897b', cipRank: 290, z: 29, isMetal: true, symbol: 'Cu' },
  Zn2:   { id: 24, color: 0x90a4ae, radius: 20, label: 'Zn²⁺',  name: 'Zinc(II)',      hex: '#90a4ae', cipRank: 300, z: 30, isMetal: true, symbol: 'Zn' },
  Br:    { id: 25, color: 0xd4433a, radius: 18, label: 'Br',    name: 'Bromo',         hex: '#d4433a', cipRank: 350, z: 35, aVal: 2.0 },
  Ru2:   { id: 26, color: 0xff8f00, radius: 20, label: 'Ru²⁺',  name: 'Ruthenium(II)', hex: '#ff8f00', cipRank: 440, z: 44, isMetal: true, symbol: 'Ru' },
  I:     { id: 27, color: 0x9c27b0, radius: 19, label: 'I',     name: 'Iodo',          hex: '#9c27b0', cipRank: 530, z: 53, aVal: 1.9 },
  Pt2:   { id: 28, color: 0xcfd8dc, radius: 21, label: 'Pt²⁺',  name: 'Platinum(II)',  hex: '#cfd8dc', cipRank: 780, z: 78, isMetal: true, symbol: 'Pt' },
};

export const ACTS = [
  { id: 1, roman: 'ACT I',   name: 'Foundations of 3D Chirality & CIP',         range: [1, 10],  color: '#00e5ff' },
  { id: 2, roman: 'ACT II',  name: 'pH Buffers & Chiral HPLC Columns',          range: [11, 20], color: '#42a5f5' },
  { id: 3, roman: 'ACT III', name: 'Multi-Gate Conservation Pipelines',         range: [21, 30], color: '#b388ff' },
  { id: 4, roman: 'ACT IV',  name: 'Coordination Chemistry, Redox & Pt(II)',    range: [31, 40], color: '#ffab00' },
  { id: 5, roman: 'ACT V',   name: 'Mechanisms: SN2, NGP, (E)/(Z) & Chairs',    range: [41, 50], color: '#00e676' },
  { id: 6, roman: 'ACT VI',  name: 'Diastereomers, Meso & Polarimetry [α]≠0',   range: [51, 62], color: '#ff80ab' },
  { id: 7, roman: 'ACT VII', name: 'Isotope CIP, Tie-Breakers & Grand Theorem', range: [63, 72], color: '#ffea00' },
  { id: 8, roman: 'ENDLESS', name: 'Endless Racemic Resolution (256 Archive)',  range: [73, 73], color: '#ff5252' },
];

export const GATE_META = {
  mirror:      { id: 1, short: 'SN2',     label: 'SN2 WALDEN',    sub: 'Inverts Hand',     color: 0xb388ff, hex: '#b388ff' },
  charge:      { id: 2, short: 'REDOX',   label: 'REDOX CELL',    sub: 'Flips +1 ↔ −1',   color: 0xffab00, hex: '#ffab00' },
  filter_l:    { id: 3, short: 'HPLC (S)',label: 'HPLC (S)',      sub: 'Passes (S)/(Z)',   color: 0x00e5ff, hex: '#00e5ff' },
  filter_r:    { id: 4, short: 'HPLC (R)',label: 'HPLC (R)',      sub: 'Passes (R)/(E)',   color: 0xff7043, hex: '#ff7043' },
  ngp:         { id: 5, short: 'NGP',     label: 'NGP RETAIN',    sub: 'Double Inv = Same',color: 0x00e676, hex: '#00e676' },
  polarimeter: { id: 6, short: '[α]≠0',   label: 'POLARIMETER',   sub: 'Blocks MESO (0°)', color: 0xffea00, hex: '#ffea00' },
  ph_acid:     { id: 7, short: 'pH 2',    label: 'ACID BUFFER',   sub: 'Protonates (+1)',  color: 0xff5252, hex: '#ff5252' },
  ph_base:     { id: 8, short: 'pH 11',   label: 'BASE BUFFER',   sub: 'Deprotonates (−1)',color: 0x40c4ff, hex: '#40c4ff' },
};

export const LEVELS = [
  {
    "id": 1,
    "act": 1,
    "mode": "TETRA_3D",
    "title": "The Two Crystals",
    "subtitle": "Pasteur · Paris, 1848",
    "compound": "L-(+)-Tartaric Acid (C2 center)",
    "narrative": [
      "Paris, 1848. Pasteur sorts gleaming tartrate crystals under candlelight.",
      "Drag or press [←/→] to inspect the 3D tetrahedron — rotation NEVER flips chirality!",
      "Press [I] to inspect IUPAC CIP priorities (1→2→3), [Q] to invert, [SPACE] to send.",
      "Lock the (S) configuration into the chiral receptor."
    ],
    "codex": {
      "title": "Louis Pasteur, 1848",
      "text": "With tweezers and a magnifying glass, Pasteur manually sorted sodium ammonium tartrate crystals into two piles by their hemihedral facets. When dissolved, one pile rotated polarised light clockwise; the other, anti-clockwise. Chirality — molecular handedness — was born as a scientific concept in that cold Paris laboratory.",
      "benefactors": "Jean-Baptiste Biot gave Pasteur access to the finest optical equipment in France and championed his work to the Académie des Sciences, lending the credibility of a distinguished elder. Antoine Balard, discoverer of bromine, provided Pasteur his laboratory at the École Normale Supérieure and defended him against critics who doubted so young a researcher.",
      "insight": "SO(3) 3D rotation conserves chirality (det = +1). Only a reflection [Q] converts (R) ↔ (S).",
      "industry": "L-(+)-Tartaric acid is used as an acidulant in wines, effervescent tablets, and baking powder worldwide — a multi-billion-dollar commodity tracing its scientific origin to Pasteur's tweezers."
    },
    "atoms": [
      {
        "type": "OH",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "COOH",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "C",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "S",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [],
    "hintText": "L-(+)-Tartaric Acid (C2 center) — CIP priority: OH(1) > COOH(2) > C(3) > H(4). Target receptor requires (S).",
    "invariantTag": "CHIRALITY",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "SO(3) 3D rotation conserves chirality (det = +1). Only a reflection [Q] converts (R) ↔ (S).",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 120
  },
  {
    "id": 2,
    "act": 1,
    "mode": "TETRA_3D",
    "title": "The Ignored Prediction",
    "subtitle": "Ida Noddack · Berlin, 1934",
    "compound": "(R)-Malic Acid",
    "narrative": [
      "Ida Noddack predicts nuclear fission in 1934 — ignored for four years.",
      "Two SN2 Walden inversion gates stand in the beamline.",
      "An even number of reflections cancels back to the identity!",
      "Deliver (R)-Malic Acid to the receptor."
    ],
    "codex": {
      "title": "Ida Noddack · Nuclear Fission, Uncredited",
      "text": "In 1934, chemist Ida Noddack published a paper suggesting that bombarding heavy nuclei with neutrons could cause them to break into large fragments — nuclear fission. Hahn, Strassmann, and Meitner are credited with discovering fission in 1938. Noddack's prior, explicit prediction was dismissed and never cited in the Nobel citation. She also co-discovered element 75 (Rhenium) in 1925, for which she was nominated for the Nobel three times without success.",
      "benefactors": "Walter Noddack, her husband and research partner, consistently credited her equally in their joint publications — unusual for the era. Otto Berg ensured her name appeared on the landmark 1925 Rhenium paper. Carl Bosch of I.G. Farben funded their X-ray spectrographic research at a time when university support was unavailable to women.",
      "insight": "Two sequential Walden inversions (SN2 → SN2) yield net retention of configuration.",
      "industry": "Rhenium — co-discovered by Noddack — is critical in high-temperature superalloys for jet turbine blades and petroleum refining catalysts. Global rhenium demand exceeds 50 tonnes/year."
    },
    "atoms": [
      {
        "type": "OH",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "C",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "COOH",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "R",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "mirror",
      "mirror"
    ],
    "hintText": "(R)-Malic Acid — CIP priority: OH(1) > COOH(2) > C(3) > H(4). Trace backwards through [mirror → mirror]: launch (R) to reach receptor (R).",
    "invariantTag": "CHIRALITY",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Two sequential Walden inversions (SN2 → SN2) yield net retention of configuration.",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 145
  },
  {
    "id": 3,
    "act": 1,
    "mode": "TETRA_3D",
    "title": "Thalidomide & Stability",
    "subtitle": "Frances Kelsey · FDA, 1960",
    "compound": "(R)-Thalidomide",
    "narrative": [
      "1960. Frances Kelsey holds the line at the FDA against unverified racemic drugs.",
      "CAUTION: Thalidomide racemizes in vivo — watch the stability clock!",
      "CIP: NH₂(1) > COOH(2) > Ring-C(3) > H(4).",
      "Deliver pure (R) before racemization erodes optical purity."
    ],
    "codex": {
      "title": "Frances Kelsey · The FDA, 1960",
      "text": "Dr Frances Oldham Kelsey, a Canadian-born pharmacologist newly appointed to the FDA, received the thalidomide application. Grünenthal's representatives called her superior repeatedly, labelling her obstructionist. She requested pharmacological data they could not supply. Her insistence on rigorous evidence kept thalidomide off the US market — sparing thousands of families. In 1962, President Kennedy awarded her the President's Award for Distinguished Federal Civilian Service.",
      "benefactors": "Dr John O. Nestor, her FDA colleague, provided critical pharmacological analysis supporting her position. Senator Estes Kefauver was simultaneously fighting for drug safety legislation; Kelsey's courage gave him political momentum to pass the Kefauver–Harris Amendment (1962). Her supervisor Dr Ralph Smith backed her refusals against intense industry pressure for the full 20 months.",
      "insight": "Chiral biological receptors distinguish (R) from (S); in vivo racemization makes stability critical.",
      "industry": "Post-thalidomide, the single-enantiomer pharmaceutical industry is worth over $200 billion annually. Drugs like S-ibuprofen and L-dopa owe their approval pathways to the framework Kelsey's refusal helped create."
    },
    "atoms": [
      {
        "type": "NH2",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "C",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "COOH",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "R",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [],
    "hintText": "(R)-Thalidomide — CIP priority: NH2(1) > COOH(2) > C(3) > H(4). Target receptor requires (R).",
    "invariantTag": "CHIRALITY",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Chiral biological receptors distinguish (R) from (S); in vivo racemization makes stability critical.",
    "urgency": true,
    "parMoves": 2,
    "opticalMagX10": 630
  },
  {
    "id": 4,
    "act": 1,
    "mode": "TETRA_3D",
    "title": "The Cortisone Race",
    "subtitle": "Percy Julian · Chicago, 1949",
    "compound": "Cortisone (C17 stereocenter)",
    "narrative": [
      "Chicago, 1949. Percy Julian synthesizes cortisone from soybean sterols.",
      "CIP: OH(1) > C=O side-chain(2) > Steroid Ring(3) > H(4).",
      "Align the true (S) stereocenter for the receptor pocket."
    ],
    "codex": {
      "title": "Percy Lavon Julian · Cortisone Synthesis, 1949",
      "text": "Percy Julian's synthesis of physostigmine (1935) and cortisone (1949) from plant sterols slashed the cost of vital drugs by orders of magnitude. He was denied a faculty position at DePauw University despite being its most distinguished alumnus. His new home in Oak Park was fire-bombed and dynamited. He built his own company, Julian Laboratories, and became a multi-millionaire through patents that fed the global steroid industry.",
      "benefactors": "Dr William Martin at DePauw University mentored Julian and helped secure his graduate fellowship at Harvard. Josef Pikl, his Austrian research partner, worked alongside him when no other chemist would. Josef Hanza at the Glidden Company hired Julian as research director in 1936 — the first Black chief chemist at a major US corporation — providing the industrial platform for the soybean sterol work.",
      "insight": "Homochiral steroid backbones require exact 3D orientation at every chiral junction.",
      "industry": "Julian's soybean sterol chemistry is the direct ancestor of industrial steroid production. The global corticosteroid market exceeds $7 billion/year."
    },
    "atoms": [
      {
        "type": "OH",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "CHO",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "C",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "S",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [],
    "hintText": "Cortisone (C17 stereocenter) — CIP priority: OH(1) > CHO(2) > C(3) > H(4). Target receptor requires (S).",
    "invariantTag": "CHIRALITY",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Homochiral steroid backbones require exact 3D orientation at every chiral junction.",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 209
  },
  {
    "id": 5,
    "act": 1,
    "mode": "TETRA_3D",
    "title": "Protactinium & L-Leucine",
    "subtitle": "Lise Meitner · Berlin, 1917",
    "compound": "L-Leucine ((S)-2-amino-4-methylpentanoic acid)",
    "narrative": [
      "Lise Meitner co-discovers element 91 and unlocks nuclear fission.",
      "No gates — pure stereochemical clarity.",
      "CIP: NH₂(1) > COOH(2) > Isobutyl-C(3) > H(4). Deliver (S)."
    ],
    "codex": {
      "title": "Lise Meitner · Protactinium and Nuclear Fission",
      "text": "Lise Meitner co-discovered element 91 with Otto Hahn in 1917. She and Hahn developed the radiochemistry that led to experimental confirmation of nuclear fission in 1938. When the Nazis annexed Austria, Meitner — Jewish — fled to Stockholm with 10 marks in her pocket. The 1944 Nobel Prize in Chemistry went to Hahn alone. Meitner was nominated 48 times for the Nobel and never received it.",
      "benefactors": "Niels Bohr arranged her emergency escape in 1938. Dutch physicist Dirk Coster personally escorted her across the Dutch–German border and deceived the border guards about her documentation. Eva von Bahr-Bergius offered Meitner immediate housing in Stockholm. Peter Debye organised relief funds for refugee scientists.",
      "insight": "With H (#4) pointing away on a hashed dash, 1→2→3 counter-clockwise is (S).",
      "industry": "Element 109 Meitnerium is named for her — the highest atomic number element named after a woman. Nuclear fission powers ~10% of global electricity."
    },
    "atoms": [
      {
        "type": "NH2",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "COOH",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "C",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "S",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [],
    "hintText": "L-Leucine ((S)-2-amino-4-methylpentanoic acid) — CIP priority: NH2(1) > COOH(2) > C(3) > H(4). Target receptor requires (S).",
    "invariantTag": "CHIRALITY",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "With H (#4) pointing away on a hashed dash, 1→2→3 counter-clockwise is (S).",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 152
  },
  {
    "id": 6,
    "act": 1,
    "mode": "TETRA_3D",
    "title": "Photo 51",
    "subtitle": "Rosalind Franklin · King's College, 1952",
    "compound": "2'-Deoxyribose (C1' glycosidic center)",
    "narrative": [
      "London, 1952. 100 hours of X-ray exposure reveal B-DNA.",
      "CIP: O(8) > N(7) > C(6) > H(1) — OH outranks NH₂!",
      "Build the natural (S) configuration of the DNA sugar link."
    ],
    "codex": {
      "title": "Rosalind Franklin · Photo 51, 1952",
      "text": "Rosalind Franklin's X-ray diffraction work at King's College produced the sharpest images of DNA ever captured. Her meticulous calculation of the helical parameters of DNA was the quantitative foundation that the double helix model required. Her supervisor Maurice Wilkins showed Photo 51 to Watson and Crick without her knowledge or consent. Watson, Crick, and Wilkins received the 1962 Nobel Prize. Franklin had died of ovarian cancer in 1958, aged 37.",
      "benefactors": "Jacques Mering at the CNRS in Paris trained Franklin in precision X-ray crystallography and was a lifelong professional supporter. Adrienne Weill helped Franklin secure her position at Birkbeck College under J.D. Bernal after she left King's. Anne Sayre, her close friend and biographer, spent decades after Franklin's death documenting and fighting the erasure of her contributions. Aaron Klug, who worked with her at Birkbeck, received the 1982 Nobel for work directly built on her techniques.",
      "insight": "Atomic number decides CIP sphere-1: O(8) > N(7) > C(6) > H(1).",
      "industry": "Understanding DNA's chiral geometry underpins the entire biotechnology industry: PCR, gene sequencing, CRISPR, mRNA vaccines. The global biotech market exceeds $1.3 trillion annually."
    },
    "atoms": [
      {
        "type": "OH",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "NH2",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "C",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "S",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [],
    "hintText": "2'-Deoxyribose (C1' glycosidic center) — CIP priority: OH(1) > NH2(2) > C(3) > H(4). Target receptor requires (S).",
    "invariantTag": "CHIRALITY",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Atomic number decides CIP sphere-1: O(8) > N(7) > C(6) > H(1).",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 560
  },
  {
    "id": 7,
    "act": 1,
    "mode": "TETRA_3D",
    "title": "The Stolen Measurement",
    "subtitle": "Franklin's Unit Cell · London, 1953",
    "compound": "2'-Deoxyribose via SN2 Inversion",
    "narrative": [
      "One SN2 Walden inversion gate sits on the beamline.",
      "Each single inversion flips (S) ↔ (R) like an umbrella in the wind.",
      "Trace backwards from the (R) receptor before pressing [SPACE]."
    ],
    "codex": {
      "title": "Franklin's Data and the Double Helix, 1953",
      "text": "In January 1953, Max Perutz shared Franklin's progress report with Watson and Crick via the MRC — a report Franklin had not been told would be circulated. It contained her precise measurements of the A-form unit cell. Watson later admitted in \"The Double Helix\" (1968) that seeing her X-ray data was decisive. King's College London formally acknowledged the injustice in 2023.",
      "benefactors": "Aaron Klug spent decades ensuring Franklin's contributions were documented and championed her work publicly for the rest of his career. Brenda Maddox published \"Rosalind Franklin: The Dark Lady of DNA\" (2002), the definitive biography that brought her story to a wide audience. Jenifer Glynn, Franklin's sister, preserved her personal letters and made them available to historians.",
      "insight": "One SN2 inversion gate reverses configuration: start (S) to arrive (R).",
      "industry": "The A-form DNA structure Franklin measured is critical to antisense therapy, siRNA drugs, and CRISPR-Cas9 cutting. RNA interference drugs represent a $6 billion therapeutic market."
    },
    "atoms": [
      {
        "type": "OH",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "NH2",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "C",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "R",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "mirror"
    ],
    "hintText": "2'-Deoxyribose via SN2 Inversion — CIP priority: OH(1) > NH2(2) > C(3) > H(4). Trace backwards through [mirror]: launch (S) to reach receptor (R).",
    "invariantTag": "CHIRALITY",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "One SN2 inversion gate reverses configuration: start (S) to arrive (R).",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 560
  },
  {
    "id": 8,
    "act": 1,
    "mode": "TETRA_3D",
    "title": "The Sulfur Exception",
    "subtitle": "Baumann · Freiburg, 1884",
    "compound": "L-Cysteine ((R)-2-amino-3-sulfanylpropanoic acid)",
    "narrative": [
      "FAMOUS CIP EXCEPTION: L-Cysteine is a natural L-amino acid — yet it is (R)!",
      "Why? Look at sphere-2: -CH₂SH has Sulfur (Z=16), which beats -COOH Oxygen (Z=8)!",
      "CIP: NH₂(1) > CH₂SH(2) > COOH(3) > H(4). Deliver true (R)-L-Cysteine!"
    ],
    "codex": {
      "title": "Why L-Cysteine Is (R) — Real IUPAC CIP Sphere-2 Rule",
      "text": "Nineteen of the twenty standard L-amino acids have (S) configuration, because -COOH outranks every carbon side chain. L-Cysteine is the lone exception: its -CH₂SH side chain carries sulfur (atomic number 16), which outranks the oxygens (atomic number 8) of -COOH at sphere 2 — making natural L-Cysteine (R)!",
      "benefactors": "Robert Cahn, Christopher Ingold, and Vladimir Prelog formalized these unambiguous atomic-number sequence rules (1956–1966) so Fischer D/L and absolute (R)/(S) could never be confused.",
      "insight": "INVARIANT: D/L describes Fischer projection ancestry; (R)/(S) obeys atomic number Z. Always check sphere-2 atoms!",
      "industry": "Cysteine disulfide bridges stabilize insulin, antibodies, and keratin across a $25B+ biopharma sector."
    },
    "atoms": [
      {
        "type": "NH2",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "COOH",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "CH2SH",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "R",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [],
    "hintText": "L-Cysteine ((R)-2-amino-3-sulfanylpropanoic acid) — CIP priority: NH2(1) > CH2SH(2) > COOH(3) > H(4). Target receptor requires (R).",
    "invariantTag": "CHIRALITY",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "L-Cysteine is (R) because -CH₂SH (C→S, Z=16) outranks -COOH (C→O,O,O, Z=8)!",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 165
  },
  {
    "id": 9,
    "act": 1,
    "mode": "TETRA_3D",
    "title": "Spearmint vs Caraway",
    "subtitle": "Olfactory Chirality · Carvone",
    "compound": "(R)-(−)-Carvone (Spearmint)",
    "narrative": [
      "Your nose is a chiral detector: (R)-Carvone smells of spearmint; (S)-Carvone of caraway!",
      "CIP: Enone C=O(1) > Ring-C(2) > CH₃(3) > H(4).",
      "An SN2 gate stands ahead — launch the mirror hand to arrive (R)."
    ],
    "codex": {
      "title": "Carvone Enantiomers — The Chiral Nose",
      "text": "Identical boiling point, density, and refractive index — yet (R)-(−)-carvone smells unmistakably of spearmint leaves while its mirror twin (S)-(+)-carvone smells of caraway rye bread. Human olfactory GPCRs are built from chiral L-amino acids, creating asymmetric binding pockets.",
      "benefactors": "Cornelia Bargmann and Linda Buck (Nobel 2004) mapped the receptor logic by which living noses decode molecular geometry.",
      "insight": "INVARIANT: Enantiomers share all achiral physical properties, differing only in chiral environments and polarized light.",
      "industry": "The global flavor and fragrance stereochemical industry exceeds $30 billion annually."
    },
    "atoms": [
      {
        "type": "CHO",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "C",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "CH3",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "R",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "mirror"
    ],
    "hintText": "(R)-(−)-Carvone (Spearmint) — CIP priority: CHO(1) > C(2) > CH3(3) > H(4). Trace backwards through [mirror]: launch (S) to reach receptor (R).",
    "invariantTag": "CHIRALITY",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Only chiral environments (enzymes, olfactory receptors, polarized light) distinguish enantiomers.",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 620
  },
  {
    "id": 10,
    "act": 1,
    "mode": "TETRA_3D",
    "title": "Orange vs Lemon",
    "subtitle": "Terpene Enantiomers · Limonene",
    "compound": "(R)-(+)-Limonene (Sweet Orange)",
    "narrative": [
      "(R)-(+)-Limonene gives orange peel its bright citrus scent.",
      "THREE SN2 inversion gates line the tube — odd count = net inversion!",
      "Trace carefully and lock (R)-(+)-Limonene."
    ],
    "codex": {
      "title": "Limonene & Odd Parity Reflections",
      "text": "Found in citrus peels worldwide, (+)-limonene is one of the most abundant renewable chiral feedstocks in green chemistry. Passing a stereocenter through an odd number of inversions (1, 3, 5...) always yields the opposite enantiomer.",
      "benefactors": "Otto Wallach (Nobel 1910) systematized terpene stereochemistry from essential oils.",
      "insight": "INVARIANT: Parity of reflections: (-1)^3 = -1. Three inversions equal one net inversion.",
      "industry": "Bio-based limonene serves as a green solvent and chiral building block for sustainable polymers."
    },
    "atoms": [
      {
        "type": "CCH",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "C",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "CH3",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "R",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "mirror",
      "mirror",
      "mirror"
    ],
    "hintText": "(R)-(+)-Limonene (Sweet Orange) — CIP priority: CCH(1) > C(2) > CH3(3) > H(4). Trace backwards through [mirror → mirror → mirror]: launch (S) to reach receptor (R).",
    "invariantTag": "CHIRALITY",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Odd numbers of SN2 inversions (3) invert chirality; even numbers (2) restore it.",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 1256
  },
  {
    "id": 11,
    "act": 2,
    "mode": "TETRA_3D",
    "title": "The Unpaid Professor",
    "subtitle": "Emmy Noether · Göttingen, 1915",
    "compound": "L-Alanine (Zwitterion pH Buffer)",
    "narrative": [
      "Emmy Noether (1915): every symmetry yields a conservation law.",
      "NEW: Press [Z] to adjust real pH Buffer (pH 2 [+1] → pH 7 [0] → pH 11 [−1])!",
      "Beamline: BASIC BUFFER (−1 shift) → SN2 WALDEN INVERSION.",
      "Deliver (S)-L-Alanine at basic charge −1 (H₂N–CH(CH₃)–COO⁻)."
    ],
    "codex": {
      "title": "Emmy Noether · Symmetry and Conservation, 1915",
      "text": "Emmy Noether was refused habilitation at Göttingen (\"What will our soldiers think when they return and find they must study at the feet of a woman?\"). David Hilbert listed her courses under his own name. Her 1915 theorem linking symmetry to conservation laws is described by physicists as one of the most important mathematical theorems ever proved. When the Nazis dismissed Jewish faculty in 1933, she fled to Bryn Mawr. She died two years later.",
      "benefactors": "David Hilbert spent years fighting the philosophy faculty for her position, famously saying \"I do not see that the sex of the candidate is an argument against her admission.\" Felix Klein co-signed her appeals. Hermann Weyl arranged her position at Bryn Mawr when she fled the Nazis. The Rockefeller Foundation financed her journey to America. Bryn Mawr president Marion Park provided a warm institutional home in the final two years of her life.",
      "insight": "Amino acids switch real charge by pH: +1 at pH 2, 0 zwitterion at pH 7, −1 at pH 11!",
      "industry": "Noether's theorem underpins every particle accelerator ever built, GPS satellite corrections, the Standard Model of physics, and semiconductor device physics. The annual semiconductor industry exceeds $500 billion."
    },
    "atoms": [
      {
        "type": "NH2",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "CH3",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "COOH",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "S",
    "checkCharge": true,
    "lockCharge": -1,
    "inputCharge": 1,
    "pkaMode": 0,
    "gates": [
      "ph_base",
      "mirror"
    ],
    "hintText": "L-Alanine (Zwitterion pH Buffer) — CIP priority: NH2(1) > COOH(2) > CH3(3) > H(4). Trace backwards through [ph_base → mirror]: launch (R) / charge +0 to reach receptor (S) / -1.",
    "invariantTag": "BOTH",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Amino acids switch real charge by pH: +1 at pH 2, 0 zwitterion at pH 7, −1 at pH 11!",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 145
  },
  {
    "id": 12,
    "act": 2,
    "mode": "TETRA_3D",
    "title": "CP Violation",
    "subtitle": "Chien-Shiung Wu · Columbia, 1956",
    "compound": "L-Glutamic Acid",
    "narrative": [
      "1956. Chien-Shiung Wu proves Cobalt-60 beta decay violates spatial parity.",
      "Beamline: SN2 → CHARGE/REDOX FLIP → SN2.",
      "Two SN2 mirrors cancel chirality; one Charge gate flips sign.",
      "Track BOTH invariants to unlock the receptor."
    ],
    "codex": {
      "title": "Chien-Shiung Wu · Parity Violation, 1956",
      "text": "Chien-Shiung Wu was already the world's foremost beta-decay experimentalist when Lee and Yang approached her. Her 1956 cobalt-60 experiment confirmed parity violation in the weak interaction — one of the most consequential experiments of the 20th century. Lee and Yang received the 1957 Nobel Prize. Wu received the inaugural Wolf Prize in Physics (1978), the National Medal of Science, and had an asteroid named after her. She was never awarded the Nobel.",
      "benefactors": "Tsung-Dao Lee and Chen-Ning Yang specifically sought Wu because only she had the technical mastery to build the experiment. Ernest Ambler and Raymond Hayward at the NBS provided the extreme low-temperature (0.01 K) equipment essential to the measurement. I.I. Rabi at Columbia, who had mentored Wu, defended her academic standing throughout the Nobel controversy.",
      "insight": "SN2 → Charge → SN2 cancels chirality while flipping net charge.",
      "industry": "CP violation understanding informs B-meson experiments (KEK, SLAC), precision tests of the Standard Model, and future collider design. Wu's techniques inform modern PET scanners and neutrino detector arrays."
    },
    "atoms": [
      {
        "type": "NH2",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "C",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "COOH",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "R",
    "checkCharge": true,
    "lockCharge": -1,
    "inputCharge": 1,
    "pkaMode": 3,
    "gates": [
      "mirror",
      "charge",
      "mirror"
    ],
    "hintText": "L-Glutamic Acid — CIP priority: NH2(1) > COOH(2) > C(3) > H(4). Trace backwards through [mirror → charge → mirror]: launch (R) / charge +1 to reach receptor (R) / -1.",
    "invariantTag": "BOTH",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "SN2 → Charge → SN2 cancels chirality while flipping net charge.",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 315
  },
  {
    "id": 13,
    "act": 2,
    "mode": "TETRA_3D",
    "title": "The Insulin Harvest",
    "subtitle": "Dorothy Hodgkin · Oxford, 1969",
    "compound": "L-Cysteine Disulfide Residue",
    "narrative": [
      "Dorothy Hodgkin maps all 800 atoms of insulin across 34 years.",
      "Remember: L-Cysteine is (R) because CH₂SH(S) > COOH(O)!",
      "Receptor wants physiological pH 7 Zwitterion (charge 0) + (R) hand.",
      "Basic Buffer shifts +1 → 0, then SN2 flips chirality!"
    ],
    "codex": {
      "title": "Dorothy Hodgkin · Insulin Structure, 1969",
      "text": "Dorothy Crowfoot Hodgkin solved the structure of penicillin (1945), vitamin B12 (1954, Nobel 1964), and insulin (1969) — three of the most complex molecules yet determined by X-ray crystallography. She worked throughout with severe rheumatoid arthritis that eventually confined her to a wheelchair. Her wartime penicillin work made mass production possible. She was the third woman to win the Nobel Prize in Chemistry and refused throughout her life to work on weapons research.",
      "benefactors": "J.D. Bernal, her PhD supervisor at Cambridge, immediately recognised her talent and gave her free rein on crystallographic problems no one else would touch, and fought for her appointment. C.H. Carlisle provided critical computational support for the penicillin structure. Guy Dodson, her research student, worked at her side across the final decade of the insulin project and became the primary steward of her scientific legacy.",
      "insight": "Physiological pH 7 gives the neutral zwitterion (NH₃⁺ / COO⁻, net charge 0).",
      "industry": "Hodgkin's insulin structure made synthetic insulin possible. The global insulin market exceeds $26 billion/year, serving over 500 million diabetics. Penicillin — made mass-producible by her structure — has saved an estimated 200 million lives."
    },
    "atoms": [
      {
        "type": "NH2",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "CH2SH",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "COOH",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "R",
    "checkCharge": true,
    "lockCharge": 0,
    "inputCharge": 1,
    "pkaMode": 0,
    "gates": [
      "ph_base",
      "mirror"
    ],
    "hintText": "L-Cysteine Disulfide Residue — CIP priority: NH2(1) > CH2SH(2) > COOH(3) > H(4). Trace backwards through [ph_base → mirror]: launch (S) / charge +1 to reach receptor (R) / +0.",
    "invariantTag": "BOTH",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Physiological pH 7 gives the neutral zwitterion (NH₃⁺ / COO⁻, net charge 0).",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 165
  },
  {
    "id": 14,
    "act": 2,
    "mode": "TETRA_3D",
    "title": "The Chiral Column",
    "subtitle": "Carl Djerassi · Mexico City, 1951",
    "compound": "Norethindrone (C17 Ethynyl center)",
    "narrative": [
      "Mexico City, 1951. Djerassi & Miramontes synthesize norethindrone.",
      "NEW GATE: Chiral HPLC (S) Column — passes ONLY (S); rejects (R)!",
      "CIP: OH(1) > −C≡CH(2) > Ring-C(3) > H(4). Pass the column cleanly."
    ],
    "codex": {
      "title": "Carl Djerassi · The Contraceptive Pill, 1951",
      "text": "Carl Djerassi's synthesis of norethindrone at Syntex in Mexico City produced the first orally active progestogen — the pharmacological basis of the contraceptive pill. He later said he felt conflicted about being the \"father of the pill\", noting that its societal effects were driven not by scientists but by the women who demanded access.",
      "benefactors": "George Rosenkranz, president of Syntex, had recruited Djerassi specifically to develop oral steroids and gave him full laboratory autonomy. Luis Miramontes, a Mexican chemistry student, was a co-inventor on the norethindrone patent and performed key synthesis steps. Russell Marker, who set up the wild yam progesterone extraction business that Rosenkranz inherited, made the entire Syntex enterprise financially viable.",
      "insight": "Chiral HPLC columns separate enantiomers using chiral stationary phases.",
      "industry": "Combined hormonal contraceptives are used by approximately 150 million women worldwide, representing a $20 billion market. Norethindrone-based products remain widely used."
    },
    "atoms": [
      {
        "type": "OH",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "CCH",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "C",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "S",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "filter_l"
    ],
    "hintText": "Norethindrone (C17 Ethynyl center) — CIP priority: OH(1) > CCH(2) > C(3) > H(4). Trace backwards through [filter_l]: launch (S) to reach receptor (S).",
    "invariantTag": "CHIRALITY",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Chiral HPLC columns separate enantiomers using chiral stationary phases.",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 317
  },
  {
    "id": 15,
    "act": 2,
    "mode": "TETRA_3D",
    "title": "The Cloudy Solution",
    "subtitle": "Stephanie Kwolek · DuPont, 1965",
    "compound": "L-Phenylalanine Precursor",
    "narrative": [
      "Delaware, 1965. Stephanie Kwolek spins liquid-crystal aramid fibers (Kevlar).",
      "Chiral HPLC (R) Column passes ONLY (R) enantiomers.",
      "CIP: NH₂(1) > COOH(2) > Ph(3) > H(4). Deliver (R) through the column."
    ],
    "codex": {
      "title": "Stephanie Kwolek · Kevlar, 1965",
      "text": "Stephanie Kwolek's discovery of liquid crystal polymers at DuPont led to Kevlar, a polyaramid fibre five times stronger per weight than steel. Her supervisor initially refused to spin her \"wrong-looking\" solution; she persisted until Charles Smullen agreed to test it. She received the National Medal of Technology, the Perkin Medal, and was inducted into the National Inventors Hall of Fame. DuPont retained all patents.",
      "benefactors": "Herbert Blades, the engineer who developed the spinning process, worked closely with Kwolek to convert her discovery into a manufacturable fibre. Paul Morgan, her research director, championed her nominations for recognition. Charles Smullen, the technician who agreed to try the non-standard spin, made the critical experimental step possible.",
      "insight": "Chiral HPLC (R) blocks (S) — always check which enantiomer survives the column first!",
      "industry": "Kevlar is used in bulletproof vests (3 million US law enforcement officers), aircraft fuselages, and cut-resistant gloves. The global aramid fibre market exceeds $4 billion/year."
    },
    "atoms": [
      {
        "type": "NH2",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "Ph",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "COOH",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "R",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "filter_r"
    ],
    "hintText": "L-Phenylalanine Precursor — CIP priority: NH2(1) > COOH(2) > Ph(3) > H(4). Trace backwards through [filter_r]: launch (R) to reach receptor (R).",
    "invariantTag": "CHIRALITY",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Chiral HPLC (R) blocks (S) — always check which enantiomer survives the column first!",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 342
  },
  {
    "id": 16,
    "act": 2,
    "mode": "TETRA_3D",
    "title": "The Impossible Result",
    "subtitle": "Cecilia Payne-Gaposchkin · Harvard, 1925",
    "compound": "L-Valine",
    "narrative": [
      "Harvard, 1925. Cecilia Payne proves stars are overwhelmingly hydrogen.",
      "Two SN2 inversions return L-Valine to its starting hand.",
      "Build (S) to emerge (S)."
    ],
    "codex": {
      "title": "Cecilia Payne-Gaposchkin · Stellar Composition, 1925",
      "text": "Cecilia Payne's 1925 Harvard doctoral thesis — described by Otto Struve as \"undoubtedly the most brilliant PhD thesis ever written in astronomy\" — demonstrated that stars are composed primarily of hydrogen and helium. Henry Norris Russell told her the result was \"clearly impossible\" and pressured her to note it as spurious. She complied. Russell published the same conclusion four years later. At Harvard, she could not receive a formal degree for decades because Harvard did not grant degrees to women.",
      "benefactors": "Harlow Shapley, director of the Harvard Observatory, hired Payne and gave her the position of technical assistant — the highest he could offer. Arthur Eddington in England had recognised her exceptional talent and encouraged her to pursue research when Cambridge refused her a degree. Otto Struve wrote the famous tribute to her thesis and later fought for her full professorship at Harvard, which she finally received in 1956.",
      "insight": "Double inversion is an identity symmetry — the truth returns intact.",
      "industry": "Understanding stellar hydrogen abundance is the foundation of astrophysics, nuclear fusion research, and the Big Bang nucleosynthesis model."
    },
    "atoms": [
      {
        "type": "NH2",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "COOH",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "C",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "S",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "mirror",
      "mirror"
    ],
    "hintText": "L-Valine — CIP priority: NH2(1) > COOH(2) > C(3) > H(4). Trace backwards through [mirror → mirror]: launch (S) to reach receptor (S).",
    "invariantTag": "CHIRALITY",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Double inversion is an identity symmetry — the truth returns intact.",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 283
  },
  {
    "id": 17,
    "act": 2,
    "mode": "TETRA_3D",
    "title": "Filter Then Invert",
    "subtitle": "Alice Ball · Hawaii, 1915",
    "compound": "Ethyl Chaulmoograte",
    "narrative": [
      "Honolulu, 1915. Alice Ball pioneers injectable chaulmoogra oil esters.",
      "Beamline: HPLC (S) → SN2 Walden Inversion.",
      "You MUST satisfy the HPLC (S) column BEFORE the SN2 gate flips you to (R)!"
    ],
    "codex": {
      "title": "Alice Ball · Chaulmoogra Oil Esters, 1915",
      "text": "Alice Ball was the first woman and first African American to graduate with a Master's in chemistry from the University of Hawaii. Her isolation of the active ethyl esters of chaulmoogra oil created the first injectable, effective treatment for leprosy. She died at 23. Her supervisor Arthur Dean published the method under his own name without acknowledgment. A colleague, Harry Hollmann, fought to restore her credit in print.",
      "benefactors": "Harry Hollmann, the physician who had commissioned Ball's research, published a letter in a medical journal specifically crediting her and fought administratively for recognition. Student activists and faculty historians in the 1990s pressured the University of Hawaii to place a plaque in her honour in 2000. Katharine Hollmann preserved correspondence documenting Ball's role for later historians.",
      "insight": "Gate order is non-commutative: satisfy chiral filters upstream before inversions.",
      "industry": "Ball's ethyl ester technique remained the global standard leprosy treatment until sulfonamide antibiotics in the 1940s. Her fatty acid ester chemistry influenced the lipid nanoparticle components used in modern mRNA vaccines."
    },
    "atoms": [
      {
        "type": "COOH",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "Ph",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "C",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "R",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "filter_l",
      "mirror"
    ],
    "hintText": "Ethyl Chaulmoograte — CIP priority: COOH(1) > Ph(2) > C(3) > H(4). Trace backwards through [filter_l → mirror]: launch (S) to reach receptor (R).",
    "invariantTag": "CHIRALITY",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Gate order is non-commutative: satisfy chiral filters upstream before inversions.",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 602
  },
  {
    "id": 18,
    "act": 2,
    "mode": "TETRA_3D",
    "title": "Three Reflections",
    "subtitle": "Katharine Burr Blodgett · GE Research, 1938",
    "compound": "Monolayer Hydroxy Acid",
    "narrative": [
      "Schenectady, 1938. Blodgett invents invisible non-reflective monolayer glass.",
      "Three reflections = one net inversion.",
      "Build (S) so three mirrors deliver (R)."
    ],
    "codex": {
      "title": "Katharine Burr Blodgett · Non-Reflective Films, 1938",
      "text": "Katharine Burr Blodgett was the first woman hired as a scientist at GE Research and the first woman to receive a PhD in physics from Cambridge (1926). Her Langmuir-Blodgett films produced the first non-reflective glass, used in cameras, submarine periscopes, eyeglasses, and cinema projection. She received six US patents and the ACS Francis P. Garvan Medal.",
      "benefactors": "Irving Langmuir, GE's Nobel laureate and her supervisor, recognised her abilities, hired her in 1918, and made the Langmuir-Blodgett collaboration genuinely bilateral — the technique bears both their names. Langmuir explicitly stated her contribution was equal to his in public correspondence. Willis Whitney, the GE Research Lab director, insisted on hiring based on ability.",
      "insight": "Any odd count of SN2 inversions reverses stereochemistry.",
      "industry": "Langmuir-Blodgett films are now used in solar cell efficiency layers, biosensors for medical diagnostics, and next-generation computer memory. The global thin-film coatings market exceeds $16 billion/year."
    },
    "atoms": [
      {
        "type": "OH",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "COOH",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "C",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "R",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "mirror",
      "mirror",
      "mirror"
    ],
    "hintText": "Monolayer Hydroxy Acid — CIP priority: OH(1) > COOH(2) > C(3) > H(4). Trace backwards through [mirror → mirror → mirror]: launch (S) to reach receptor (R).",
    "invariantTag": "CHIRALITY",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Any odd count of SN2 inversions reverses stereochemistry.",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 190
  },
  {
    "id": 19,
    "act": 2,
    "mode": "TETRA_3D",
    "title": "The Shikonin Pigment",
    "subtitle": "Chika Kuroda · Tohoku, 1918",
    "compound": "(R)-Shikonin Naphthoquinone",
    "narrative": [
      "Japan’s first female chemistry BSc, Chika Kuroda solves natural dye structures.",
      "Acidic Buffer shifts neutral (0) → protonated (+1), then HPLC (S) selects (S).",
      "Set pH 7 (0) and (S) so the beamline delivers (S) / +1."
    ],
    "codex": {
      "title": "Chika Kuroda · Natural Pigments, 1913",
      "text": "Chika Kuroda was the second Japanese woman to earn a doctorate in chemistry (1929) and spent her career isolating and characterising natural pigments. She isolated carthamin from safflower, studied the structure of shikonin (the first Japanese natural dye to be commercially synthesised). She served as professor at Tohoku University and at RIKEN.",
      "benefactors": "Majima Riko, the director of the RIKEN organic chemistry division, recruited and promoted Kuroda at a time when female academics at Japanese research institutes were essentially non-existent. Her mentor Miyake Hayari facilitated her entry into the male-dominated chemistry programme. The Rockefeller Foundation's International Education Board funded her study period at Oxford.",
      "insight": "Acidic buffers protonate basic sites (+1 shift) without touching carbon stereocenters.",
      "industry": "Carthamin and shikonin chemistry formed the foundation of Japanese industrial dye chemistry. Modern synthetic shikonin is produced as an anticancer compound and natural red dye for cosmetics."
    },
    "atoms": [
      {
        "type": "OH",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "Ph",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "C",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "S",
    "checkCharge": true,
    "lockCharge": 1,
    "inputCharge": 0,
    "pkaMode": 0,
    "gates": [
      "ph_acid",
      "filter_l"
    ],
    "hintText": "(R)-Shikonin Naphthoquinone — CIP priority: OH(1) > Ph(2) > C(3) > H(4). Trace backwards through [ph_acid → filter_l]: launch (S) / charge +1 to reach receptor (S) / +1.",
    "invariantTag": "BOTH",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Acidic buffers protonate basic sites (+1 shift) without touching carbon stereocenters.",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 138
  },
  {
    "id": 20,
    "act": 2,
    "mode": "TETRA_3D",
    "title": "The Eclipse Lamp",
    "subtitle": "Wang Zhenyi · Nanjing, 1788",
    "compound": "Natural Terpenoid Alcohol",
    "narrative": [
      "1788. Wang Zhenyi models lunar eclipses with a lamp, mirror, and table.",
      "HPLC (R) selects (R), then two mirrors preserve (R).",
      "Deliver (R) cleanly through all three optics."
    ],
    "codex": {
      "title": "Wang Zhenyi · Astronomy and Mathematics, Qing Dynasty",
      "text": "Wang Zhenyi (1768–1797) was a Chinese astronomer, mathematician, poet, and philosopher who produced work of remarkable precision with no formal institutional support. She demonstrated the mechanism of lunar eclipses using a round table, a bronze mirror, and a lamp. She simplified Chinese mathematical texts to make them accessible to those without elite educations. She died at 29.",
      "benefactors": "Zhan Mei, her husband, preserved, compiled, and published her Collected Works after her death — ensuring their survival when they would otherwise have been lost. Her maternal grandmother's family provided access to an extensive private library where she educated herself. Xiong Jiazhen, her poetry mentor, encouraged her to circulate her scientific writings.",
      "insight": "A filter followed by an even number of inversions preserves the selected hand.",
      "industry": "Wang Zhenyi's mathematical simplifications of commercial arithmetic contributed to practical calculation methods used in trade and astronomy across the Qing Dynasty."
    },
    "atoms": [
      {
        "type": "OH",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "CH3",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "C",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "R",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "filter_r",
      "mirror",
      "mirror"
    ],
    "hintText": "Natural Terpenoid Alcohol — CIP priority: OH(1) > C(2) > CH3(3) > H(4). Trace backwards through [filter_r → mirror → mirror]: launch (R) to reach receptor (R).",
    "invariantTag": "CHIRALITY",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "A filter followed by an even number of inversions preserves the selected hand.",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 240
  },
  {
    "id": 21,
    "act": 3,
    "mode": "TETRA_3D",
    "title": "The Chromosomal Switch",
    "subtitle": "Nettie Stevens · Bryn Mawr, 1905",
    "compound": "Thymidine C1' Stereocenter",
    "narrative": [
      "Nettie Stevens discovers XY chromosomal sex determination in 1905.",
      "SN2 inversion comes BEFORE HPLC (S)!",
      "Launch (R) so SN2 flips it to (S) right in time to pass the column."
    ],
    "codex": {
      "title": "Nettie Stevens · Sex Chromosomes, 1905",
      "text": "Nettie Stevens's 1905 paper identified sex determination as a chromosomal mechanism. Edmund Wilson published similar conclusions simultaneously; Thomas Hunt Morgan, who later won the Nobel for chromosome theory, gave credit primarily to Wilson. Stevens died of breast cancer in 1912, aged 50, shortly after receiving her first significant faculty position.",
      "benefactors": "Edmund Beecher Wilson formally acknowledged Stevens's independent contribution in his own paper — credit that was unusual in the era. E.B. Conklin at Princeton advocated for her appointment and highlighted her technical microscopy work as superior to most male contemporaries. Bryn Mawr president M. Carey Thomas had built the college specifically as a place where women could do serious graduate work in science.",
      "insight": "When SN2 precedes an HPLC column, invert your starting material so the product passes!",
      "industry": "The chromosomal theory of sex determination is the foundation of human genetics, prenatal testing (karyotyping), and sex-linked genetic disease diagnosis."
    },
    "atoms": [
      {
        "type": "OH",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "C",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "NH2",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "S",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "mirror",
      "filter_l"
    ],
    "hintText": "Thymidine C1' Stereocenter — CIP priority: OH(1) > NH2(2) > C(3) > H(4). Trace backwards through [mirror → filter_l]: launch (R) to reach receptor (S).",
    "invariantTag": "CHIRALITY",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "When SN2 precedes an HPLC column, invert your starting material so the product passes!",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 325
  },
  {
    "id": 22,
    "act": 3,
    "mode": "TETRA_3D",
    "title": "The Electric Arc",
    "subtitle": "Hertha Ayrton · London, 1902",
    "compound": "L-Proline",
    "narrative": [
      "Hertha Ayrton solves the physics of carbon arc lighting and sand ripples.",
      "Two Basic Buffers shift pH 2 (+1) → pH 7 (0) → pH 11 (−1)!",
      "Trace both protonation steps and the final SN2 mirror."
    ],
    "codex": {
      "title": "Hertha Ayrton · Electric Arc, 1901",
      "text": "Hertha Ayrton was elected Fellow of the Physical Society in 1899 and proposed for Fellowship of the Royal Society in 1902, but the application was rejected: married women could not be fellows. She published definitive research on the electric arc and sand ripple formation. During WWI she invented the Ayrton fan — a hand-operated device that cleared poison gas from trenches by generating vortices — saving thousands of lives.",
      "benefactors": "William Edward Ayrton, her husband and professor, collaborated openly with her, insisted on joint publication credit, and publicly championed her nomination. Marie Curie and Hertha Ayrton were close friends — Curie brought her children to stay with Ayrton in England when fleeing press attention in France. Isabella Marks, her childhood friend, had earlier funded her education at Girton College, Cambridge.",
      "insight": "Stepwise deprotonation of an amino acid moves +1 → 0 (zwitterion) → −1.",
      "industry": "The stable electric arc Ayrton characterised is used in carbon arc welding (a $20 billion industry), theatrical and film lighting, and UV sterilisation for water and air treatment."
    },
    "atoms": [
      {
        "type": "NH2",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "C",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "COOH",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "S",
    "checkCharge": true,
    "lockCharge": -1,
    "inputCharge": 1,
    "pkaMode": 0,
    "gates": [
      "ph_base",
      "ph_base",
      "mirror"
    ],
    "hintText": "L-Proline — CIP priority: NH2(1) > COOH(2) > C(3) > H(4). Trace backwards through [ph_base → ph_base → mirror]: launch (R) / charge +1 to reach receptor (S) / -1.",
    "invariantTag": "BOTH",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Stepwise deprotonation of an amino acid moves +1 → 0 (zwitterion) → −1.",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 850
  },
  {
    "id": 23,
    "act": 3,
    "mode": "TETRA_3D",
    "title": "Hexagonal Benzene",
    "subtitle": "Kathleen Lonsdale · London, 1929",
    "compound": "p-Nitrophenylalanine",
    "narrative": [
      "Kathleen Lonsdale proves the benzene ring is perfectly flat and hexagonal.",
      "CIP: −NO₂(1) > −COOH(2) > Ph(3) > H(4).",
      "Beamline: SN2 → HPLC (R) → SN2. Satisfy the middle filter to reach (S)!"
    ],
    "codex": {
      "title": "Kathleen Lonsdale · Benzene Ring Structure, 1929",
      "text": "Kathleen Lonsdale's 1929 X-ray analysis of hexamethylbenzene proved the benzene ring is planar — resolving a structural debate since Kekulé's 1865 proposal. She was one of the first two women elected to the Royal Society (1945, alongside Marjory Stephenson). During WWII she was imprisoned for a month for refusing to register for civil defence — she was a Quaker pacifist. She later became the first female president of the International Union of Crystallography.",
      "benefactors": "William Henry Bragg, Nobel laureate and director of the Davy-Faraday Laboratory, hired Lonsdale as his research assistant after she graduated — circumventing barriers that otherwise would have prevented her academic employment. He provided her with some of the best X-ray equipment in Britain. Her husband Thomas Lonsdale actively supported her career, taking on domestic responsibilities and encouraging her research.",
      "insight": "Start (S) → SN2 flips to (R) (passes HPLC R!) → second SN2 restores (S).",
      "industry": "Benzene's planar ring structure is the foundation of organic chemistry. Aromatic compounds represent over 75% of marketed drugs. The global aromatic chemicals market exceeds $80 billion."
    },
    "atoms": [
      {
        "type": "NO2",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "COOH",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "Ph",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "S",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "mirror",
      "filter_r",
      "mirror"
    ],
    "hintText": "p-Nitrophenylalanine — CIP priority: NO2(1) > COOH(2) > Ph(3) > H(4). Trace backwards through [mirror → filter_r → mirror]: launch (S) to reach receptor (S).",
    "invariantTag": "CHIRALITY",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Start (S) → SN2 flips to (R) (passes HPLC R!) → second SN2 restores (S).",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 215
  },
  {
    "id": 24,
    "act": 3,
    "mode": "TETRA_3D",
    "title": "Enzyme Kinetics",
    "subtitle": "Maud Menten · Berlin, 1913",
    "compound": "L-Histidine",
    "narrative": [
      "Maud Menten co-derives the Michaelis-Menten equation of enzyme catalysis.",
      "Histidine buffers blood near pH 7 (charge 0).",
      "Acidify from −1 → 0 and pass SN2 into HPLC (S)!"
    ],
    "codex": {
      "title": "Maud Menten · Enzyme Kinetics, 1913",
      "text": "Maud Menten travelled to Berlin in 1912 to collaborate with Leonor Michaelis after Canadian universities refused her graduate research access. Their derivation of enzyme kinetic equations is the most cited equation in biochemistry. She returned to the University of Pittsburgh where she was a research associate for 30 years, never given a full professorship, and pioneered histochemistry techniques still used in pathology today.",
      "benefactors": "Leonor Michaelis co-authored the landmark paper with genuine acknowledgment of their equal contributions — the equation bears both their names, which was unusual given that she was a foreign woman in imperial Germany. John Jacob Abel at Johns Hopkins publicly cited Menten's work and facilitated her professional connections in the United States.",
      "insight": "Protonation state controls enzyme active-site binding just as strictly as chirality.",
      "industry": "The Michaelis-Menten framework governs drug metabolism modelling, enzyme assay design, and bioreactor engineering. The global enzyme engineering market exceeds $12 billion."
    },
    "atoms": [
      {
        "type": "NH2",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "C",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "COOH",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "S",
    "checkCharge": true,
    "lockCharge": 0,
    "inputCharge": -1,
    "pkaMode": 0,
    "gates": [
      "ph_acid",
      "mirror",
      "filter_l"
    ],
    "hintText": "L-Histidine — CIP priority: NH2(1) > COOH(2) > C(3) > H(4). Trace backwards through [ph_acid → mirror → filter_l]: launch (R) / charge -1 to reach receptor (S) / +0.",
    "invariantTag": "BOTH",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Protonation state controls enzyme active-site binding just as strictly as chirality.",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 385
  },
  {
    "id": 25,
    "act": 3,
    "mode": "TETRA_3D",
    "title": "Sweet Wormwood",
    "subtitle": "Tu Youyou · Beijing, 1972",
    "compound": "Artemisinin Chiral Core",
    "narrative": [
      "Tu Youyou discovers artemisinin using cold ether extraction (Nobel 2015).",
      "Cold extraction preserves the delicate peroxide stereocenters.",
      "Pass HPLC (R) and shift pH 7 (0) → pH 11 (−1)."
    ],
    "codex": {
      "title": "Tu Youyou · Artemisinin, 1972",
      "text": "Tu Youyou led a secret military research project in China during the Cultural Revolution to find treatments for drug-resistant malaria. Screening over 2000 traditional Chinese herbal remedies, she identified artemisinin from sweet wormwood. She tested it on herself first to confirm safety. She received the Nobel Prize in Medicine in 2015, aged 84, the first Chinese woman Nobel laureate in science.",
      "benefactors": "Colleagues Zhang Chunfang and Lang Linfu helped with the extraction chemistry when conventional methods failed. The critical low-temperature ether extraction insight came partly from an ancient text identified by pharmacologist Yu Yagang. Academician Rao Zighe of the Chinese Academy of Sciences later championed formal recognition of the Project 523 team's work.",
      "insight": "Cold isolation preserves stereochemical purity where heat causes decomposition.",
      "industry": "Artemisinin and its derivatives are on the WHO essential medicines list. The global artemisinin market exceeds $1 billion/year; treatments save an estimated 100,000+ lives/year."
    },
    "atoms": [
      {
        "type": "OH",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "CH3",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "C",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "R",
    "checkCharge": true,
    "lockCharge": -1,
    "inputCharge": 0,
    "pkaMode": 0,
    "gates": [
      "filter_r",
      "ph_base"
    ],
    "hintText": "Artemisinin Chiral Core — CIP priority: OH(1) > C(2) > CH3(3) > H(4). Trace backwards through [filter_r → ph_base]: launch (R) / charge +0 to reach receptor (R) / -1.",
    "invariantTag": "BOTH",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Cold isolation preserves stereochemical purity where heat causes decomposition.",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 660
  },
  {
    "id": 26,
    "act": 3,
    "mode": "TETRA_3D",
    "title": "The Pulsar Clock",
    "subtitle": "Jocelyn Bell Burnell · Cambridge, 1967",
    "compound": "L-Isoleucine (Cα center)",
    "narrative": [
      "Jocelyn Bell Burnell discovers radio pulsars by hand across 4.5 acres of wire.",
      "Double HPLC (R) columns enforce extreme enantiomeric excess (>99.9% ee).",
      "Build (R) to pass both chiral selectors."
    ],
    "codex": {
      "title": "Jocelyn Bell Burnell · Pulsar Discovery, 1967",
      "text": "Jocelyn Bell Burnell, as a graduate student, built 4.5 acres of radio telescope by hand and noticed a repeated radio pulse — a pulsar. Antony Hewish and Martin Ryle received the 1974 Nobel Prize. Bell Burnell was not included. She has consistently responded with grace, and donated the entire Breakthrough Prize ($3M, 2018) to establish a fund for underrepresented students in physics.",
      "benefactors": "Anthony Hewish publicly credited Bell Burnell's observational work in his Nobel lecture. Fred Hoyle publicly argued she should have shared the Nobel. The Institute of Physics (UK) gave her the Royal Medal and supported her later career; she eventually became its president.",
      "insight": "Tandem identical chiral columns amplify optical purity without inverting configuration.",
      "industry": "Pulsars are used as the most accurate natural clocks known — pulsar timing arrays are being used to detect gravitational waves from supermassive black hole mergers."
    },
    "atoms": [
      {
        "type": "NH2",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "C",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "COOH",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "R",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "filter_r",
      "filter_r"
    ],
    "hintText": "L-Isoleucine (Cα center) — CIP priority: NH2(1) > COOH(2) > C(3) > H(4). Trace backwards through [filter_r → filter_r]: launch (R) to reach receptor (R).",
    "invariantTag": "CHIRALITY",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Tandem identical chiral columns amplify optical purity without inverting configuration.",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 124
  },
  {
    "id": 27,
    "act": 3,
    "mode": "TETRA_3D",
    "title": "The Identity Symmetry",
    "subtitle": "Chandra Prescod-Weinstein · Cosmology",
    "compound": "tert-Leucine",
    "narrative": [
      "Four gates: Charge → SN2 → Charge → SN2.",
      "Two charge flips cancel; two reflections cancel. Net = Identity!",
      "Deliver (S) / +1 straight through the symmetry loop."
    ],
    "codex": {
      "title": "Chandra Prescod-Weinstein · Axion Physics and Science Justice",
      "text": "Chandra Prescod-Weinstein is a theoretical cosmologist specialising in axion dark matter physics and particle physics phenomenology. She is also one of the most prominent voices in science for equity and justice. Her book \"The Disordered Cosmos\" (2021) is both a physics text and a critique of the social structures of science.",
      "benefactors": "The American Physical Society's Committee on the Status of Women in Physics provided institutional backing for her equity advocacy. Fellow marginalised physicists in the community provided the intellectual ecosystem that sustained her scientific and social contributions. The Lambda Literary Foundation supported her public writing.",
      "insight": "Even pairs of commuting involutions (C² = I, P² = I) compose to the Identity.",
      "industry": "Axion physics drives next-generation dark matter detector design (ADMX, ABRACADABRA). If axions are confirmed, it would restructure cosmology."
    },
    "atoms": [
      {
        "type": "NH2",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "COOH",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "C",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "S",
    "checkCharge": true,
    "lockCharge": 1,
    "inputCharge": -1,
    "pkaMode": 3,
    "gates": [
      "charge",
      "mirror",
      "charge",
      "mirror"
    ],
    "hintText": "tert-Leucine — CIP priority: NH2(1) > COOH(2) > C(3) > H(4). Trace backwards through [charge → mirror → charge → mirror]: launch (S) / charge +1 to reach receptor (S) / +1.",
    "invariantTag": "BOTH",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Even pairs of commuting involutions (C² = I, P² = I) compose to the Identity.",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 300
  },
  {
    "id": 28,
    "act": 3,
    "mode": "TETRA_3D",
    "title": "CRISPR Base Stacking",
    "subtitle": "Jennifer Doudna & Emmanuelle Charpentier · 2012",
    "compound": "RNA 2'-OH Ribose Center",
    "narrative": [
      "Berkeley, 2012. Programmable CRISPR-Cas9 RNA-guided DNA cleavage.",
      "Trace backwards: Basic Buffer → HPLC (S) → SN2 Inversion.",
      "Deliver (R) / −1 to the ribonucleoprotein complex."
    ],
    "codex": {
      "title": "Jennifer Doudna · CRISPR-Cas9, 2012",
      "text": "Jennifer Doudna and Emmanuelle Charpentier's 2012 Science paper describing CRISPR-Cas9 as a programmable genome-editing system earned them the 2020 Nobel Prize in Chemistry — the first all-female Nobel pair in a science category. The underlying CRISPR mechanism depends entirely on the chirality of DNA: the guide RNA pairs with the target strand only through chiral base stacking.",
      "benefactors": "Emmanuelle Charpentier was Doudna's co-equal partner and co-Nobel recipient. Martin Jinek, the postdoctoral researcher who did key biochemical experiments, is first author on the seminal paper. Samuel Sternberg performed critical single-molecule experiments. Howard Hughes Medical Institute provided long-term funding security for Doudna's exploratory research.",
      "insight": "Trace 3-gate pipelines from receptor back to bench: lock → invert → filter → buffer.",
      "industry": "CRISPR therapeutics market projected to exceed $10 billion by 2030. Gene editing is in clinical trials for sickle cell disease, beta-thalassemia, and cancer immunotherapy."
    },
    "atoms": [
      {
        "type": "OH",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "NH2",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "C",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "R",
    "checkCharge": true,
    "lockCharge": -1,
    "inputCharge": 0,
    "pkaMode": 0,
    "gates": [
      "ph_base",
      "filter_l",
      "mirror"
    ],
    "hintText": "RNA 2'-OH Ribose Center — CIP priority: OH(1) > NH2(2) > C(3) > H(4). Trace backwards through [ph_base → filter_l → mirror]: launch (S) / charge +0 to reach receptor (R) / -1.",
    "invariantTag": "BOTH",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Trace 3-gate pipelines from receptor back to bench: lock → invert → filter → buffer.",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 235
  },
  {
    "id": 29,
    "act": 3,
    "mode": "TETRA_3D",
    "title": "Dark Matter Rotation",
    "subtitle": "Vera Rubin · Carnegie, 1970",
    "compound": "D-Glucuronic Acid",
    "narrative": [
      "Vera Rubin proves galaxy rotation curves demand unseen dark matter.",
      "Beamline: SN2 → Charge Flip → HPLC (R).",
      "Set starting hand AND charge so both survive to the (R) / +1 lock."
    ],
    "codex": {
      "title": "Vera Rubin · Dark Matter Evidence, 1970",
      "text": "Vera Rubin's measurements of galaxy rotation curves provided the first robust observational evidence for dark matter. She was refused access to the Palomar Observatory telescope for years because it had no women's bathroom. She was nominated multiple times for the Nobel Prize, which she did not receive before her death in 2016.",
      "benefactors": "W. Kent Ford, her observational partner at Carnegie, developed the highly sensitive spectrograph that made the rotation curve measurements possible and collaborated equitably across decades. Allan Sandage provided her with telescope time when Palomar did not. The Vera Rubin Observatory was named posthumously in her honour.",
      "insight": "Every upstream choice propagates cleanly down the beamline.",
      "industry": "Dark matter cosmology drives all large-scale sky survey programmes. The Vera Rubin Observatory is the premier next-generation survey facility."
    },
    "atoms": [
      {
        "type": "OH",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "COOH",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "C",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "R",
    "checkCharge": true,
    "lockCharge": 1,
    "inputCharge": 1,
    "pkaMode": 3,
    "gates": [
      "mirror",
      "charge",
      "filter_r"
    ],
    "hintText": "D-Glucuronic Acid — CIP priority: OH(1) > COOH(2) > C(3) > H(4). Trace backwards through [mirror → charge → filter_r]: launch (S) / charge -1 to reach receptor (R) / +1.",
    "invariantTag": "BOTH",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Every upstream choice propagates cleanly down the beamline.",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 360
  },
  {
    "id": 30,
    "act": 3,
    "mode": "TETRA_3D",
    "title": "The Sequence Atlas",
    "subtitle": "Margaret Dayhoff · NIH, 1965",
    "compound": "L-Glutamine",
    "narrative": [
      "Margaret Dayhoff invents the single-letter amino acid code & bioinformatics.",
      "Twin HPLC (S) filters bracket a Basic Buffer (+1 → 0 zwitterion).",
      "Build (S) / +1 to pass both columns and land neutral."
    ],
    "codex": {
      "title": "Margaret Dayhoff · Protein Sequence Databases, 1965",
      "text": "Margaret Dayhoff created the first protein sequence database (PIR), the single-letter amino acid code, and the PAM substitution matrices — direct ancestors of the BLOSUM matrices used in BLAST searches today. Her 1965 \"Atlas of Protein Sequence and Structure\" created the field of bioinformatics. She wrote code on IBM 7090 punch cards.",
      "benefactors": "Robert Ledley at the National Biomedical Research Foundation gave Dayhoff computing resources, institutional backing, and co-authored early papers. The NIH provided sustained funding for the sequence database. Richard Schwartz, her research associate, co-developed the PAM matrices and is named on the foundational papers.",
      "insight": "Chiral filters do not alter charge, and pH buffers do not alter Cα stereochemistry.",
      "industry": "Dayhoff's PAM matrices are the direct ancestor of BLAST similarity scoring (used 10 billion times/year). The global bioinformatics software market is $14 billion."
    },
    "atoms": [
      {
        "type": "NH2",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "COOH",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "C",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "S",
    "checkCharge": true,
    "lockCharge": 0,
    "inputCharge": 1,
    "pkaMode": 0,
    "gates": [
      "filter_l",
      "ph_base",
      "filter_l"
    ],
    "hintText": "L-Glutamine — CIP priority: NH2(1) > COOH(2) > C(3) > H(4). Trace backwards through [filter_l → ph_base → filter_l]: launch (S) / charge +1 to reach receptor (S) / +0.",
    "invariantTag": "BOTH",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Chiral filters do not alter charge, and pH buffers do not alter Cα stereochemistry.",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 63
  },
  {
    "id": 31,
    "act": 4,
    "mode": "TETRA_3D",
    "title": "Direct Crystallography",
    "subtitle": "Isabella Karle · NRL, 1956",
    "compound": "L-Valine Crystal Lattice",
    "narrative": [
      "Isabella Karle makes Direct Methods crystallography work in the lab.",
      "SN2 → SN2 → Charge Flip: mirrors cancel, charge flips.",
      "Build (S) / +1 to arrive (S) / −1."
    ],
    "codex": {
      "title": "Isabella Karle · Direct Methods in Crystallography, 1956",
      "text": "Isabella Karle developed the experimental techniques that made Herbert Hauptman and Jerome Karle's \"direct methods\" for X-ray crystallography practically useful. Their method won the 1985 Nobel Prize — for Hauptman and Jerome Karle only. Isabella worked at the Naval Research Laboratory for over 60 years, solving thousands of molecular structures.",
      "benefactors": "Herbert Hauptman acknowledged in his Nobel lecture that the experimental implementation of direct methods was largely Isabella's work. The Naval Research Laboratory's funding structure provided her with institutional continuity that university positions would have denied. The US Navy's materials science mission gave her structural chemistry work direct national defence relevance.",
      "insight": "Cancel mirror pairs first, then solve the remaining charge flip.",
      "industry": "Direct methods crystallography solved 90% of the drug structures in the Cambridge Structural Database (over 1 million entries)."
    },
    "atoms": [
      {
        "type": "NH2",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "COOH",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "C",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "S",
    "checkCharge": true,
    "lockCharge": -1,
    "inputCharge": -1,
    "pkaMode": 3,
    "gates": [
      "mirror",
      "mirror",
      "charge"
    ],
    "hintText": "L-Valine Crystal Lattice — CIP priority: NH2(1) > COOH(2) > C(3) > H(4). Trace backwards through [mirror → mirror → charge]: launch (S) / charge +1 to reach receptor (S) / -1.",
    "invariantTag": "BOTH",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Cancel mirror pairs first, then solve the remaining charge flip.",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 283
  },
  {
    "id": 32,
    "act": 4,
    "mode": "TETRA_3D",
    "title": "Thiol Rational Design",
    "subtitle": "Gertrude Elion · 1950",
    "compound": "L-Cysteine Thiol Motif",
    "narrative": [
      "Gertrude Elion pioneers rational drug design without a doctorate (Nobel 1988).",
      "Remember: L-Cysteine is (R) (CH₂SH > COOH)!",
      "HPLC (R) passes (R), Charge flips +1→−1, SN2 inverts (R)→(S)."
    ],
    "codex": {
      "title": "Gertrude Elion · Rational Drug Design, 1950s–1980s",
      "text": "Gertrude Elion co-developed (with George Hitchings) the rational drug design approach — targeting specific biochemical differences between human cells and pathogens. Without a PhD (rejected from graduate programmes because she was a woman), she developed 6-mercaptopurine (first effective leukemia drug), azathioprine (first immunosuppressant for organ transplant), and acyclovir (first effective antiviral). She shared the 1988 Nobel Prize in Medicine.",
      "benefactors": "George Hitchings hired Elion as his research assistant in 1944 without requiring a doctorate — when no pharmaceutical company would. He gave her increasing independence and creative control and ensured she received joint authorship and a Nobel nomination. Henry Wellcome's Research Endowment Trust funded the basic research without pressure for immediate commercial output.",
      "insight": "Work backwards: (S)/−1 ← SN2 from (R)/−1 ← Charge from (R)/+1 ← passes HPLC (R).",
      "industry": "Acyclovir and its relatives treat herpes, chickenpox, and CMV — $2 billion market. Azathioprine enabled organ transplantation, opening a $16 billion immunosuppressant market."
    },
    "atoms": [
      {
        "type": "NH2",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "COOH",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "CH2SH",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "S",
    "checkCharge": true,
    "lockCharge": -1,
    "inputCharge": -1,
    "pkaMode": 3,
    "gates": [
      "filter_r",
      "charge",
      "mirror"
    ],
    "hintText": "L-Cysteine Thiol Motif — CIP priority: NH2(1) > CH2SH(2) > COOH(3) > H(4). Trace backwards through [filter_r → charge → mirror]: launch (R) / charge +1 to reach receptor (S) / -1.",
    "invariantTag": "BOTH",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Work backwards: (S)/−1 ← SN2 from (R)/−1 ← Charge from (R)/+1 ← passes HPLC (R).",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 165
  },
  {
    "id": 33,
    "act": 4,
    "mode": "TETRA_3D",
    "title": "The Crowned Capsid",
    "subtitle": "June Almeida · Glasgow, 1966",
    "compound": "N-Acetylneuraminic Acid",
    "narrative": [
      "Self-taught electron microscopist June Almeida images the first coronavirus.",
      "Four gates: SN2 → HPLC (S) → SN2 → Charge Flip.",
      "Launch (R) / +1 so it hits (S) at the filter and arrives (R) / −1!"
    ],
    "codex": {
      "title": "June Almeida · Coronavirus Imaging, 1966",
      "text": "June Almeida, a self-taught electron microscopist with no university degree, was the first person to image a coronavirus and name the entire family of viruses. She developed immuno-electron microscopy — using antibodies to aggregate virus particles for easier identification. She died in 2007; her coronavirus images became globally famous during the COVID-19 pandemic.",
      "benefactors": "David Tyrrell at the MRC Common Cold Unit provided the virus samples that let Almeida identify the coronavirus. Anthony Waterson at St Thomas's Hospital recognised her extraordinary skill and gave her the research independence to pursue novel imaging techniques.",
      "insight": "Middle chiral columns pin the exact intermediate hand in multi-step routes.",
      "industry": "mRNA vaccines against COVID-19 — which saved an estimated 20 million lives in their first year — target the spike protein visible in Almeida's original images."
    },
    "atoms": [
      {
        "type": "OH",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "COOH",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "NH2",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "R",
    "checkCharge": true,
    "lockCharge": -1,
    "inputCharge": -1,
    "pkaMode": 3,
    "gates": [
      "mirror",
      "filter_l",
      "mirror",
      "charge"
    ],
    "hintText": "N-Acetylneuraminic Acid — CIP priority: OH(1) > NH2(2) > COOH(3) > H(4). Trace backwards through [mirror → filter_l → mirror → charge]: launch (R) / charge +1 to reach receptor (R) / -1.",
    "invariantTag": "BOTH",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Middle chiral columns pin the exact intermediate hand in multi-step routes.",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 320
  },
  {
    "id": 34,
    "act": 4,
    "mode": "TETRA_3D",
    "title": "The Alpha Helix",
    "subtitle": "Robert Corey & Linus Pauling · 1951",
    "compound": "Right-Handed α-Helix Alanine",
    "narrative": [
      "L-Alanine residues fold naturally into right-handed α-helices.",
      "Four gates form the identity symmetry. Deliver (S) / +1."
    ],
    "codex": {
      "title": "Robert Corey · Protein Secondary Structure, 1951",
      "text": "Robert Corey at Caltech provided the precise bond length and angle measurements that Linus Pauling used to propose the alpha helix and beta sheet structures. The Pauling-Corey structures are the two fundamental elements of all protein secondary structure. Corey received less recognition than his contribution warranted, though he was elected to the National Academy of Sciences.",
      "benefactors": "Linus Pauling gave Corey full latitude to pursue bond geometry measurements over many years without pressure for immediate publications — an unusual and generous research management style. Warren Weaver at the Rockefeller Foundation provided major funding for the Caltech structural chemistry programme.",
      "insight": "Right-handed protein helices arise directly from homochiral L-(S)-amino acids.",
      "industry": "Protein secondary structure prediction is the foundation of structural bioinformatics. AlphaFold2 alone has predicted 200+ million protein structures."
    },
    "atoms": [
      {
        "type": "NH2",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "COOH",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "CH3",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "S",
    "checkCharge": true,
    "lockCharge": 1,
    "inputCharge": -1,
    "pkaMode": 3,
    "gates": [
      "charge",
      "mirror",
      "charge",
      "mirror"
    ],
    "hintText": "Right-Handed α-Helix Alanine — CIP priority: NH2(1) > COOH(2) > CH3(3) > H(4). Trace backwards through [charge → mirror → charge → mirror]: launch (S) / charge +1 to reach receptor (S) / +1.",
    "invariantTag": "BOTH",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Right-handed protein helices arise directly from homochiral L-(S)-amino acids.",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 145
  },
  {
    "id": 35,
    "act": 4,
    "mode": "TETRA_3D",
    "title": "The Cobalt Cage",
    "subtitle": "Alfred Werner · Zürich, 1893",
    "compound": "[Co(en)₃]³⁺ Coordination Stereocenter",
    "narrative": [
      "Zürich, 1893. Alfred Werner proves chirality does NOT require carbon!",
      "Co³⁺ (Z=27) sits as highest CIP priority in this coordination motif.",
      "CIP: Co³⁺(1) > OH(2) > NH₂(3) > COOH(4). Build the Λ / (S) hand."
    ],
    "codex": {
      "title": "Alfred Werner · Coordination Chemistry, 1893",
      "text": "Alfred Werner proposed in 1893 that metal ions have a primary valence (oxidation state) and a secondary valence (coordination number) with a defined geometry. His tris(ethylenediamine)cobalt(III) complex — [Co(en)₃]³⁺ — exists as Δ and Λ optical isomers, proving that chirality is not exclusive to carbon. Werner resolved these enantiomers by fractional crystallisation. He was awarded the 1913 Nobel Prize in Chemistry — the first given for inorganic chemistry.",
      "benefactors": "Victor Merz, his mentor at ETH Zürich, recognised Werner's unusual theoretical intuition and provided laboratory facilities. Arthur Hantzsch, despite initially opposing Werner's theory, engaged seriously with it and helped force its acceptance through sustained debate. Victor Villiger collaborated on the resolution experiments that provided the experimental proof.",
      "insight": "Inorganic metal complexes obey the exact same mirror-symmetry laws as carbon.",
      "industry": "Coordination chemistry is the basis of all transition metal catalysis: Fischer-Tropsch synthesis, Ziegler-Natta polyethylene, Wilkinson's catalyst for hydrogenation, and the platinum drugs (cisplatin, carboplatin, oxaliplatin) for cancer. The global metal catalyst market exceeds $20 billion per year."
    },
    "atoms": [
      {
        "type": "Co3",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "OH",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "NH2",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "COOH",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "S",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [],
    "hintText": "[Co(en)₃]³⁺ Coordination Stereocenter — CIP priority: Co3(1) > OH(2) > NH2(3) > COOH(4). Target receptor requires (S).",
    "invariantTag": "CHIRALITY",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Inorganic metal complexes obey the exact same mirror-symmetry laws as carbon.",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 890
  },
  {
    "id": 36,
    "act": 4,
    "mode": "SQUARE_PLANAR",
    "title": "Cisplatin Geometry",
    "subtitle": "Barnett Rosenberg · Michigan State, 1965",
    "compound": "cis-[Pt(NH₃)₂Cl₂] (Cisplatin)",
    "narrative": [
      "1965. Barnett Rosenberg discovers platinum complexes halt tumor cell division.",
      "NEW MODE — TRUE SQUARE-PLANAR Pt²⁺ GEOMETRY (not tetrahedral carbon!):",
      "CIS = identical ligands ADJACENT (90°) — crosslinks DNA cleanly.",
      "TRANS = identical ligands OPPOSITE (180°) — clinically inactive!",
      "Press [Q] to isomerize CIS ↔ TRANS and lock CISPLATIN!"
    ],
    "codex": {
      "title": "Barnett Rosenberg · Cisplatin Discovery, 1965",
      "text": "Barnett Rosenberg at Michigan State University discovered cisplatin accidentally while studying the effects of electric fields on bacterial cell division. The active compound was cis-diamminedichloroplatinum(II) — forming from platinum electrodes in the ammonium chloride solution. Cisplatin entered clinical use in 1978. Its geometric isomer, transplatin (trans geometry), is essentially inactive against tumours but more toxic. The difference between life-saving drug and useless poison is purely geometrical.",
      "benefactors": "Loretta van Camp, a Michigan State biology graduate student, made the key observation about bacterial morphology that pointed to the platinum compound. The National Cancer Institute funded the subsequent development despite initial scepticism. Tom Connors at the UK Medical Research Council championed clinical development when US institutions hesitated.",
      "insight": "INVARIANT: Square-planar d8 Pt(II) complexes cannot rotate freely into each other; cis (90°) and trans (180°) are distinct geometric diastereomers.",
      "industry": "Cisplatin and its successors (carboplatin, oxaliplatin) are used in 50% of all chemotherapy regimens. Oxaliplatin (Eloxatin) has a chiral diaminocyclohexane ligand — (1R,2R)-DACH — that determines receptor binding. The platinum anticancer drug market is $2 billion per year."
    },
    "squarePlanar": {
      "metal": "Pt2",
      "corners": [
        "Cl",
        "NH2",
        "Cl",
        "NH2"
      ]
    },
    "lockChirality": "CIS",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [],
    "hintText": "cis-[Pt(NH₃)₂Cl₂] places both Cl ligands at 90° (adjacent) so they bind adjacent DNA guanine bases. Press [Q] to toggle TRANS (180°) → CIS (90°).",
    "invariantTag": "GEOMETRY",
    "allowedMoves": [
      "rotate",
      "swap"
    ],
    "teachingMoment": "Cisplatin works ONLY because its two Cl ligands are cis (90°), matching DNA guanine spacing!",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 0
  },
  {
    "id": 37,
    "act": 4,
    "mode": "TETRA_3D",
    "title": "The Iron Porphyrin",
    "subtitle": "Hans Fischer · Munich, 1930",
    "compound": "Heme Iron Redox Core (Fe³⁺ ↔ Fe²⁺)",
    "narrative": [
      "Munich, 1930. Hans Fischer synthesizes heme — the iron core of hemoglobin.",
      "Press [Z] to switch real Redox State: Fe³⁺ (Met-Hb, +1) ↔ Fe²⁺ (Active, −1).",
      "Redox Cell reduces Fe³⁺→Fe²⁺, then SN2 inverts hand. Deliver (S) / Fe²⁺!"
    ],
    "codex": {
      "title": "Hans Fischer · Porphyrin Synthesis, 1930",
      "text": "Hans Fischer synthesised haemin (iron protoporphyrin IX) in 1929 and received the Nobel Prize in Chemistry in 1930. Haemoglobin carries oxygen via Fe²⁺ — the ferrous state. Oxidation to Fe³⁺ (methaemoglobin) destroys oxygen-carrying capacity. The coordination geometry of iron within the porphyrin ring is precisely chiral — and changes upon oxygenation. Fischer's synthetic achievement validated the structure of the molecule that colours blood red.",
      "benefactors": "Richard Willstätter, the previous Nobel laureate in plant pigments (1915), championed Fischer's work and provided intellectual lineage. Fischer's student Martin Strell carried the synthesis forward. The Bavarian Academy of Sciences provided institutional funding for what was considered an impossibly ambitious synthesis.",
      "insight": "Hemoglobin binds O₂ only in the reduced Fe²⁺ state; Fe³⁺ cannot carry oxygen.",
      "industry": "Iron porphyrin chemistry underpins haemoglobin research ($8B diagnostic market), artificial blood development, photodynamic cancer therapy (PDT), cytochrome P450 drug metabolism, and haem-based biosensors used in hospital blood analysers."
    },
    "atoms": [
      {
        "type": "Fe3",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "NH2",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "OH",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "COOH",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "S",
    "checkCharge": true,
    "lockCharge": -1,
    "inputCharge": 1,
    "pkaMode": 3,
    "gates": [
      "charge",
      "mirror"
    ],
    "hintText": "Heme Iron Redox Core (Fe³⁺ ↔ Fe²⁺) — CIP priority: Fe3(1) > OH(2) > NH2(3) > COOH(4). Trace backwards through [charge → mirror]: launch (R) / charge +1 to reach receptor (S) / -1.",
    "invariantTag": "BOTH",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Hemoglobin binds O₂ only in the reduced Fe²⁺ state; Fe³⁺ cannot carry oxygen.",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 410
  },
  {
    "id": 38,
    "act": 4,
    "mode": "SQUARE_PLANAR",
    "title": "The Trans Effect",
    "subtitle": "Ilya Chernyaev · Moscow, 1926",
    "compound": "trans-[Pt(NH₃)₂Cl₂] via Thermal Isomerization",
    "narrative": [
      "1926. Chernyaev discovers the Trans Effect governing platinum substitution order.",
      "Add Cl⁻ to [Pt(NH₃)₄]²⁺ → TRANS; add NH₃ to [PtCl₄]²⁻ → CIS!",
      "Beamline carries an Isomerization Mirror (CIS ↔ TRANS) + HPLC (CIS) gate.",
      "Start CIS so the column passes it, then isomerize cleanly to TRANS!"
    ],
    "codex": {
      "title": "Ilya Chernyaev · The Trans Effect in Square-Planar Pt(II), 1926",
      "text": "Russian chemist Ilya Chernyaev showed why the order of adding ligands to Pt(II) selects cis vs trans cleanly: Cl⁻ exerts a stronger trans-directing influence than NH₃. This kinetic rule lets inorganic chemists synthesize pure cisplatin or transplatin at will.",
      "benefactors": "Lev Chugaev founded the Russian coordination chemistry school at St. Petersburg where Chernyaev trained.",
      "insight": "INVARIANT: Kinetic ligand-order control selects 90° cis vs 180° trans isomers in d8 square-planar complexes.",
      "industry": "Chernyaev’s trans-effect rules are used daily in manufacturing cisplatin, carboplatin, and oxaliplatin."
    },
    "squarePlanar": {
      "metal": "Pt2",
      "corners": [
        "Cl",
        "NH2",
        "Cl",
        "NH2"
      ]
    },
    "lockChirality": "TRANS",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "filter_r",
      "mirror"
    ],
    "hintText": "HPLC (CIS) passes ONLY 90° CIS, then the Isomerization gate flips CIS → TRANS (180°). Press [Q] to build CIS first, then [SPACE].",
    "invariantTag": "GEOMETRY",
    "allowedMoves": [
      "rotate",
      "swap"
    ],
    "teachingMoment": "Kinetic order of ligand substitution lets chemists pick cis (90°) or trans (180°) selectively.",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 0
  },
  {
    "id": 39,
    "act": 4,
    "mode": "TETRA_3D",
    "title": "The Copper Enzyme",
    "subtitle": "Keilin & Mann · Cambridge, 1938",
    "compound": "Blue Copper Active Site (Cu²⁺/Cu⁺)",
    "narrative": [
      "Cambridge, 1938. Metalloenzymes coordinate Cu²⁺ with cysteine thiol and histidine.",
      "CIP: Cu²⁺(1) > SH(2) > NH₂(3) > COOH(4).",
      "HPLC (S) passes ONLY (S), then SN2 flips (S) → (R). Deliver (R)!"
    ],
    "codex": {
      "title": "Copper and Zinc in Enzyme Active Sites",
      "text": "Copper and zinc are the most common catalytic metal ions in enzyme active sites after iron. Copper(II) in laccase, ceruloplasmin, and tyrosinase catalyses oxidations central to lignin degradation (paper industry), melanin synthesis, and iron metabolism. Zinc(II) in carbonic anhydrase, carboxypeptidase, and matrix metalloproteinases uses tetrahedral coordination chirality to orient substrates. Zinc deficiency (affecting 2 billion people) causes impaired wound healing, immune dysfunction, and growth retardation.",
      "benefactors": "David Keilin at Cambridge identified the cytochrome system and mentored a generation of biochemists who characterised metalloenzymes. Britton Chance at Pennsylvania developed stopped-flow spectrophotometry, enabling kinetics of metal enzyme reactions. Earl Frieden at Florida State established copper biochemistry as a distinct field.",
      "insight": "In v3.00 this classic enzyme puzzle is 100% consistent: start (S) → HPLC (S) → SN2 → (R).",
      "industry": "Copper enzyme chemistry underpins industrial bleaching (laccase-based), biosensor electrodes (laccase in glucose monitors), bioremediation, and anti-cancer agents targeting ceruloplasmin. The global enzyme engineering market is $12B."
    },
    "atoms": [
      {
        "type": "Cu2",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "SH",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "NH2",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "COOH",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "R",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "filter_l",
      "mirror"
    ],
    "hintText": "Blue Copper Active Site (Cu²⁺/Cu⁺) — CIP priority: Cu2(1) > SH(2) > NH2(3) > COOH(4). Trace backwards through [filter_l → mirror]: launch (S) to reach receptor (R).",
    "invariantTag": "CHIRALITY",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "In v3.00 this classic enzyme puzzle is 100% consistent: start (S) → HPLC (S) → SN2 → (R).",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 490
  },
  {
    "id": 40,
    "act": 4,
    "mode": "TETRA_3D",
    "title": "Chlorophyll Magnesium",
    "subtitle": "Richard Willstätter · Zürich, 1915",
    "compound": "Mg²⁺ Porphyrin Anchor",
    "narrative": [
      "Every green leaf anchors Mg²⁺ inside a chiral chlorin ring to harvest sunlight.",
      "CIP: Mg²⁺(Z=12) > OH(8) > NH₂(7) > CH₃(6).",
      "Pass twin HPLC (R) gates around a Redox Flip to arrive (R) / −1!"
    ],
    "codex": {
      "title": "Richard Willstätter · Chlorophyll Structure, 1915",
      "text": "Willstätter proved that magnesium — not iron — sits at the heart of chlorophyll, capturing photons that power Earth’s biosphere. The surrounding chlorin ring contains three stereocenters locking the pigment into photosynthetic reaction centers.",
      "benefactors": "Hans Fischer later completed the full synthesis and structural proof of chlorophyll’s porphyrin relatives.",
      "insight": "INVARIANT: Swapping Mg²⁺ for Fe²⁺ transforms a light-harvesting antenna into an oxygen-transport heme.",
      "industry": "Artificial photosynthesis and dye-sensitized solar cells draw directly on chlorophyll coordination geometry."
    },
    "atoms": [
      {
        "type": "Mg2",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "NH2",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "OH",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "CH3",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "R",
    "checkCharge": true,
    "lockCharge": -1,
    "inputCharge": -1,
    "pkaMode": 3,
    "gates": [
      "filter_r",
      "charge",
      "filter_r"
    ],
    "hintText": "Mg²⁺ Porphyrin Anchor — CIP priority: Mg2(1) > OH(2) > NH2(3) > CH3(4). Trace backwards through [filter_r → charge → filter_r]: launch (R) / charge +1 to reach receptor (R) / -1.",
    "invariantTag": "BOTH",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Mg²⁺ (Z=12) outranks O, N, and C in CIP priority.",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 270
  },
  {
    "id": 41,
    "act": 5,
    "mode": "TETRA_3D",
    "title": "Orbital Symmetry",
    "subtitle": "Woodward, Hoffmann & Epiotis · 1965–1975",
    "compound": "Frontier Orbital Facial Selectivity",
    "narrative": [
      "Frontier molecular orbital lobes dictate which face of a π bond reacts.",
      "NOTE TRUE CIP: OH(Z=8) > NH₂(Z=7) > Ph(Z=6) > CH₃(Z=6)!",
      "Four gates compose to identity — deliver (R) / +1."
    ],
    "codex": {
      "title": "Nicolaus Epiotis · Structural Theory of Organic Chemistry",
      "text": "Nicolaus Epiotis at the University of Washington developed an orbital symmetry theory of chemical reactivity in the 1970s–1980s. His multi-volume Structural Theory of Organic Chemistry argued that bonding, stereochemistry, and reactivity all derive from the symmetry of orbital interactions — ionic-covalent mixing and hyperconjugation — rather than from steric effects alone. His work was controversial and contested, but his treatment of facial selectivity in pericyclic reactions (which face of a π system an incoming nucleophile attacks) directly addresses chirality creation. His ideas influenced modern computational treatments of stereoselectivity.",
      "benefactors": "Roald Hoffmann (Nobel 1981), with whom Epiotis engaged in sustained scientific debate, helped define the theoretical landscape in which Epiotis worked. His University of Washington colleagues provided an environment of vigorous theoretical chemistry. The NSF sustained his research programme across decades of work that did not always receive immediate acceptance.",
      "insight": "Exact CIP atomic numbers: OH(1) > NH₂(2) > Ph(3) > CH₃(4).",
      "industry": "Orbital symmetry principles underpin the design of asymmetric organocatalysts (List, MacMillan — Nobel 2021), transition-state modelling for pharmaceutical synthesis, and the rational design of enantioselective enzymes by directed evolution."
    },
    "atoms": [
      {
        "type": "OH",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "Ph",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "NH2",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "CH3",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "R",
    "checkCharge": true,
    "lockCharge": 1,
    "inputCharge": -1,
    "pkaMode": 3,
    "gates": [
      "charge",
      "mirror",
      "charge",
      "mirror"
    ],
    "hintText": "Frontier Orbital Facial Selectivity — CIP priority: OH(1) > NH2(2) > Ph(3) > CH3(4). Trace backwards through [charge → mirror → charge → mirror]: launch (R) / charge +1 to reach receptor (R) / +1.",
    "invariantTag": "BOTH",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Exact CIP atomic numbers: OH(1) > NH₂(2) > Ph(3) > CH₃(4).",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 310
  },
  {
    "id": 42,
    "act": 5,
    "mode": "TETRA_3D",
    "title": "SN2 Walden Inversion",
    "subtitle": "Paul Walden · Riga, 1896",
    "compound": "2-Chloropropanoic Acid",
    "narrative": [
      "Paul Walden (1896) discovers back-side nucleophilic attack turns carbon inside-out!",
      "CIP: Cl(17) > OH(8) > COOH(6) > H(1).",
      "One SN2 Walden gate stands ahead — launch (R) to invert into (S)!"
    ],
    "codex": {
      "title": "SN2 Walden Inversion — Back-Face Attack",
      "text": "Paul Walden in 1896 discovered that converting malic acid through a cycle of reactions produced opposite optical rotations at each step — without understanding why. The mechanism was elucidated by Edward Hughes and Christopher Ingold at University College London in the 1930s as bimolecular nucleophilic substitution (SN2): the nucleophile attacks the back of the C–X bond, inverting configuration in a single step like an umbrella turning inside-out. Every SN2 reaction is a chirality inverter — a chemical mirror gate. Solomon's Organic Chemistry, the most used undergraduate text, begins sterochemistry with this reaction.",
      "benefactors": "Christopher Ingold and Edward Hughes developed the SN1/SN2 mechanistic framework in a landmark series of papers (1935–1940). Emil Fischer's stereochemical conventions provided the language. Saul Winstein at UCLA extended the framework with neighbouring group participation, clarifying the limits of simple inversion.",
      "insight": "Back-side SN2 attack always inverts a tetrahedral center: (R) → (S).",
      "industry": "SN2 reactions are among the most used transformations in pharmaceutical synthesis. Asymmetric SN2 routes (chiral phase-transfer catalysts, chiral leaving groups) produce single-enantiomer drugs at hundreds of tonnes per year. Understanding inversion vs. retention is required for FDA approval of any chiral drug."
    },
    "atoms": [
      {
        "type": "Cl",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "COOH",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "OH",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "S",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "mirror"
    ],
    "hintText": "2-Chloropropanoic Acid — CIP priority: Cl(1) > OH(2) > COOH(3) > H(4). Trace backwards through [mirror]: launch (R) to reach receptor (S).",
    "invariantTag": "CHIRALITY",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Back-side SN2 attack always inverts a tetrahedral center: (R) → (S).",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 150
  },
  {
    "id": 43,
    "act": 5,
    "mode": "ALKENE_EZ",
    "title": "E2 Alkene Geometry",
    "subtitle": "Zaitsev / Hofmann / Cahn-Ingold-Prelog",
    "compound": "(E)-1-Bromo-2-chloropropene",
    "narrative": [
      "NEW MODE — TRUE RIGID C=C π-BOND ALKENE (E)/(Z) ISOMERISM!",
      "The π bond prevents free rotation. Compare CIP ranks on EACH double-bond carbon:",
      "(Z) = Zusammen (high-priority groups SAME side). (E) = Entgegen (OPPOSITE sides)!",
      "Left C: Br(35) > H(1). Right C: Cl(17) > CH₃(6).",
      "Press [Q] to switch (Z) ↔ (E) and lock (E)-1-Bromo-2-chloropropene!"
    ],
    "codex": {
      "title": "E2 Elimination and E/Z Stereochemistry",
      "text": "E2 (bimolecular elimination) requires anti-periplanar geometry between the proton being removed and the leaving group. This geometric requirement means that the configuration of the starting material determines the geometry (E or Z) of the resulting alkene. In Solomon's Organic Chemistry (Chapter 7), this is the canonical example of how a reaction mechanism enforces a stereochemical outcome. The E/Z designation of alkenes is a form of geometric isomerism — distinct from but related to R/S chirality.",
      "benefactors": "Alexander Zaitsev at Kazan University established the major-product rule in 1875. August Wilhelm von Hofmann at the Royal College of Chemistry established the competing rule (less substituted product) in 1851. Christopher Ingold's E/Z nomenclature system (1951) unified the field. William Doering and colleagues at Columbia established the anti-periplanar mechanism definitively in the 1950s.",
      "insight": "INVARIANT: Restricted rotation around a C=C π bond creates rigid (E) opposite and (Z) same-side diastereomers determined by CIP priority on each alkene carbon.",
      "industry": "E/Z selectivity in pharmaceutical synthesis is critical: tamoxifen (breast cancer) requires the Z-configuration; its E-isomer is a liver carcinogen. Industrial fat hydrogenation produces trans fatty acids (E-configuration) — implicated in cardiovascular disease — driving the food industry shift to palm oil and high-oleic sunflower oil."
    },
    "alkene": {
      "leftTop": "Br",
      "leftBot": "H",
      "rightTop": "Cl",
      "rightBot": "CH3"
    },
    "lockChirality": "E",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [],
    "hintText": "Left carbon: Br(1) > H(2). Right carbon: Cl(1) > CH₃(2). Currently Br & Cl are on the SAME side = (Z). Press [Q] to flip the right carbon into (E) (opposite sides)!",
    "invariantTag": "ALKENE_EZ",
    "allowedMoves": [
      "rotate",
      "swap"
    ],
    "teachingMoment": "Alkenes use (E) [opposite] and (Z) [same side] by comparing CIP ranks separately on each C=C carbon.",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 0
  },
  {
    "id": 44,
    "act": 5,
    "mode": "CONFORMER_CHAIR",
    "title": "Conformational Analysis",
    "subtitle": "Derek Barton & Odd Hassel · Nobel 1969",
    "compound": "trans-1,4-Cyclohexanediol / Methylcyclohexane",
    "narrative": [
      "NEW MODE — TRUE 3D CYCLOHEXANE CHAIR RING-FLIP!",
      "Axial groups suffer 1,3-diaxial steric clash (measured in real A-value kJ/mol)!",
      "Equatorial groups point safely outward (0.0 kJ/mol strain).",
      "Press [Q] to ring-flip the chair and minimize ΔG steric strain for the enzyme pocket!"
    ],
    "codex": {
      "title": "Derek Barton · Conformational Analysis, 1950",
      "text": "Derek Barton at Oxford University published a landmark paper in 1950 correlating the physical and chemical properties of steroids with the conformations of their cyclohexane rings. He showed that equatorial substituents are more stable than axial ones, and that reaction rates depend on conformation. This work earned him the 1969 Nobel Prize in Chemistry (shared with Odd Hassel, who had pioneered electron diffraction studies of cyclohexane). Solomon's coverage of conformational analysis in Chapter 4 builds directly on Barton's framework.",
      "benefactors": "Robert Robinson at Oxford provided Barton with access to the steroid collection essential for the study. Odd Hassel at Oslo had provided the experimental electron diffraction data on cyclohexane conformations that Barton interpreted. Louis Fieser at Harvard, whose steroid textbook was the authoritative reference, validated Barton's framework rapidly.",
      "insight": "INVARIANT: Cyclohexane ring-flip converts every axial bond to equatorial and vice versa, trading 1,3-diaxial steric clash (A-values in kJ/mol) for conformational stability.",
      "industry": "Conformational analysis is essential in drug design: the bioactive conformation of a drug may not be its most stable free conformation. Computational conformational searching is a $2B market in pharmaceutical R&D. Steroid drugs — all conformationally locked — represent a $30B market."
    },
    "chair": {
      "sub1": "Ph",
      "sub1Axial": true,
      "sub2": "OH",
      "sub2Axial": true
    },
    "lockChirality": "EQ",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [],
    "hintText": "Phenyl (A = 12.0 kJ/mol) and OH (A = 3.9 kJ/mol) are currently AXIAL (15.9 kJ/mol clash!). Press [Q] to ring-flip both into EQUATORIAL positions (0.0 kJ/mol)!",
    "invariantTag": "CONFORMER",
    "allowedMoves": [
      "rotate",
      "swap"
    ],
    "teachingMoment": "Bulky substituents strongly favor equatorial positions to escape 1,3-diaxial steric hindrance.",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 0
  },
  {
    "id": 45,
    "act": 5,
    "mode": "ALKENE_EZ",
    "title": "Oleic Acid & Vision",
    "subtitle": "Natural cis-(Z) Double Bonds · Retinal",
    "compound": "(Z)-2-Pentenoic Acid (Kinked Membrane Motif)",
    "narrative": [
      "Natural unsaturated olive oil (oleic acid) and visual rhodopsin rely on (Z) alkenes!",
      "Left C: COOH(78) > H(10). Right C: Et(62) > H(10).",
      "A Photo-Isomerization Mirror gate sits on the beamline (just like light hitting retinal!).",
      "Trace backwards so light isomerizes your alkene into the target (Z) form!"
    ],
    "codex": {
      "title": "Photochemical (Z) ↔ (E) Isomerization in Human Vision",
      "text": "Every photon your eye detects triggers a single picosecond (Z) → (E) isomerization of 11-cis-retinal inside rhodopsin. Likewise, cis-(Z) fatty acids keep cell membranes fluid, whereas industrial trans-(E) fats pack rigidly.",
      "benefactors": "George Wald (Nobel 1967) uncovered the cis-trans retinal chemistry of sight.",
      "insight": "INVARIANT: A photon breaks the π bond transiently, flipping (Z) ↔ (E) — a photochemical mirror gate.",
      "industry": "Understanding (Z)/(E) geometry revolutionized nutrition science, optogenetics, and molecular switches."
    },
    "alkene": {
      "leftTop": "COOH",
      "leftBot": "H",
      "rightTop": "Et",
      "rightBot": "H"
    },
    "lockChirality": "Z",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "mirror"
    ],
    "hintText": "Photo-Isomerization flips (E) ↔ (Z). To arrive (Z) at the receptor, press [Q] to start with (E), then press [SPACE]!",
    "invariantTag": "ALKENE_EZ",
    "allowedMoves": [
      "rotate",
      "swap"
    ],
    "teachingMoment": "Photochemical π-bond isomerization powers vision in every vertebrate eye.",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 0
  },
  {
    "id": 46,
    "act": 5,
    "mode": "ALKENE_EZ",
    "title": "Tamoxifen Selectivity",
    "subtitle": "Dora Richardson · ICI, 1962",
    "compound": "(Z)-Tamoxifen Core Alkene",
    "narrative": [
      "1962. Chemist Dora Richardson synthesizes tamoxifen — saving millions of lives.",
      "ONLY the (Z)-isomer acts as the therapeutic estrogen-receptor modulator!",
      "Left C: OCH₃(95) > Ph(68). Right C: Ph(68) > Et(62).",
      "Pass HPLC (E) then Photo-Isomerize into pure (Z)-Tamoxifen!"
    ],
    "codex": {
      "title": "Dora Richardson · Synthesis & Stereoselectivity of Tamoxifen, 1962",
      "text": "Dora Richardson at ICI Pharmaceuticals synthesized and separated the geometric isomers of tamoxifen, discovering that the (Z) isomer blocks estrogen-dependent breast cancer while the (E) isomer displays opposing hormonal activity.",
      "benefactors": "Arthur Walpole championed Richardson’s compound internally when management moved to cancel the project.",
      "insight": "INVARIANT: Four-substituent alkenes still obey strict CIP rank comparison on each carbon independently.",
      "industry": "Tamoxifen is listed on the WHO Model List of Essential Medicines and has saved millions of lives worldwide."
    },
    "alkene": {
      "leftTop": "OCH3",
      "leftBot": "Ph",
      "rightTop": "Ph",
      "rightBot": "Et"
    },
    "lockChirality": "Z",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "filter_r",
      "mirror"
    ],
    "hintText": "Left: OCH₃(1) > Ph(2). Right: Ph(1) > Et(2). Start (E) to pass HPLC (E), then the isomerization mirror converts it to (Z)!",
    "invariantTag": "ALKENE_EZ",
    "allowedMoves": [
      "rotate",
      "swap"
    ],
    "teachingMoment": "Never eyeball \"cis/trans\" on tetrasubstituted alkenes — always rank each C=C carbon by CIP!",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 0
  },
  {
    "id": 47,
    "act": 5,
    "mode": "TETRA_3D",
    "title": "Neighbouring Group Participation",
    "subtitle": "Saul Winstein · UCLA, 1939",
    "compound": "2-Bromopropanoate Anion (NGP Retention)",
    "narrative": [
      "1939. Saul Winstein solves a mystery: why do some substitutions RETAIN chirality?",
      "NEW GATE: NGP RETENTION — internal backside attack + second backside attack = DOUBLE INVERSION!",
      "Two rapid inversions inside one reaction step preserve your exact (S) hand.",
      "Build (S) and watch NGP keep configuration unchanged!"
    ],
    "codex": {
      "title": "Saul Winstein · Neighbouring Group Participation (Anchimeric Assistance), 1939",
      "text": "When a nearby carboxylate, thiol, or alkene pushes out a leaving group from the backside, it forms a cyclic bridged intermediate (first inversion). The incoming nucleophile then opens that ring from the backside (second inversion) — giving 100% stereochemical RETENTION!",
      "benefactors": "Christopher Ingold and Edward Hughes laid the SN2 framework that Winstein dramatically expanded.",
      "insight": "INVARIANT: NGP = two intramolecular SN2 steps in one flask: (-1) × (-1) = +1 (net retention)!",
      "industry": "Anchimeric assistance is heavily used in carbohydrate glycosylation to construct vaccines and glycodrugs."
    },
    "atoms": [
      {
        "type": "Br",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "COOH",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "CH3",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "S",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "ngp"
    ],
    "hintText": "2-Bromopropanoate Anion (NGP Retention) — CIP priority: Br(1) > COOH(2) > CH3(3) > H(4). Trace backwards through [ngp]: launch (S) to reach receptor (S).",
    "invariantTag": "CHIRALITY",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "NGP Retention performs double-inversion in one mechanism: (S) stays (S), (R) stays (R)!",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 290
  },
  {
    "id": 48,
    "act": 5,
    "mode": "CONFORMER_CHAIR",
    "title": "The Equatorial Anchor",
    "subtitle": "1,3-Diaxial Clash · A-Value Competition",
    "compound": "cis-1-Methyl-4-phenylcyclohexane",
    "narrative": [
      "One substituent is equatorial while the other is axial — you cannot put BOTH equatorial!",
      "Who wins the equatorial seat? Compare real A-values:",
      "Phenyl = 12.0 kJ/mol vs Methyl = 7.3 kJ/mol!",
      "Ring-flip [Q] so the bulkier Phenyl escapes axial clash (saving 4.7 kJ/mol)!"
    ],
    "codex": {
      "title": "Competing A-Values in Disubstituted Cyclohexanes",
      "text": "When geometry forces one group axial and one equatorial (such as cis-1,4-disubstituted rings), the equilibrium strongly favors whichever chair places the larger A-value group equatorial. At 25 °C, a 4.7 kJ/mol preference puts ~87% of molecules in the lower-strain chair.",
      "benefactors": "Ernest Eliel compiled definitive experimental conformational A-values for organic chemistry.",
      "insight": "INVARIANT: Lowest Gibbs free energy (smallest sum of axial A-values) dominates conformational equilibrium.",
      "industry": "Conformationally biased rings are routine scaffolds in medicinal chemistry to pre-organize binding shape."
    },
    "chair": {
      "sub1": "Ph",
      "sub1Axial": true,
      "sub2": "CH3",
      "sub2Axial": false
    },
    "lockChirality": "EQ",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [],
    "hintText": "Compare axial strain: Ph axial = 12.0 kJ/mol vs CH₃ axial = 7.3 kJ/mol. Press [Q] to put Ph equatorial (7.3 kJ/mol wins)!",
    "invariantTag": "CONFORMER",
    "allowedMoves": [
      "rotate",
      "swap"
    ],
    "teachingMoment": "In a chair competition, ALWAYS put the substituent with the larger A-value equatorial!",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 0
  },
  {
    "id": 49,
    "act": 5,
    "mode": "CONFORMER_CHAIR",
    "title": "Menthol’s Triple Equatorial",
    "subtitle": "(−)-Menthol Chair Lock · Peppermint",
    "compound": "(1R,2S,5R)-(−)-Menthol Chair",
    "narrative": [
      "Why is natural (−)-Menthol the most stable of all 8 menthol stereoisomers?",
      "Because ONE chair places its isopropyl (9.2 kJ/mol) AND hydroxyl (3.9 kJ/mol) ALL equatorial!",
      "Currently your ring sits in the strained all-axial conformer (13.1 kJ/mol).",
      "Ring-flip [Q] into the 0.0 kJ/mol equatorial peppermint pocket!"
    ],
    "codex": {
      "title": "(−)-Menthol — Nature’s All-Equatorial Chair Champion",
      "text": "Of the eight stereoisomers of menthol, only the (−)/(+)-menthol pair can place all three ring substituents (isopropyl, methyl, and hydroxyl) simultaneously equatorial — explaining both its extraordinary thermodynamic stability and its sharp cooling action at TRPM8 receptors.",
      "benefactors": "Ryoji Noyori’s catalytic Takasago process produces >3,000 tonnes/year of pure (−)-menthol.",
      "insight": "INVARIANT: All-equatorial cyclohexane chairs reach 0.0 kJ/mol 1,3-diaxial strain.",
      "industry": "Global (−)-menthol production exceeds 30,000 tonnes/year across oral care, confections, and soothing balms."
    },
    "chair": {
      "sub1": "C",
      "sub1Axial": true,
      "sub2": "OH",
      "sub2Axial": true
    },
    "lockChirality": "EQ",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [],
    "hintText": "Both Isopropyl (9.2 kJ/mol) and OH (3.9 kJ/mol) are axial (13.1 kJ/mol). Press [Q] to ring-flip to the 0.0 kJ/mol all-equatorial chair!",
    "invariantTag": "CONFORMER",
    "allowedMoves": [
      "rotate",
      "swap"
    ],
    "teachingMoment": "Natural (−)-menthol puts all three groups equatorial — zero 1,3-diaxial clash!",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 0
  },
  {
    "id": 50,
    "act": 5,
    "mode": "TETRA_3D",
    "title": "SN2 vs NGP Cascade",
    "subtitle": "Retention Meets Inversion",
    "compound": "2-Bromosuccinate",
    "narrative": [
      "Combine both substitution pathways in one 4-gate synthesis!",
      "NGP retains → HPLC (S) selects → SN2 inverts → NGP retains.",
      "Launch the exact stereocenter that survives and lands (R)."
    ],
    "codex": {
      "title": "SN2 Walden Inversion — Back-Face Attack",
      "text": "Paul Walden in 1896 discovered that converting malic acid through a cycle of reactions produced opposite optical rotations at each step — without understanding why. The mechanism was elucidated by Edward Hughes and Christopher Ingold at University College London in the 1930s as bimolecular nucleophilic substitution (SN2): the nucleophile attacks the back of the C–X bond, inverting configuration in a single step like an umbrella turning inside-out. Every SN2 reaction is a chirality inverter — a chemical mirror gate. Solomon's Organic Chemistry, the most used undergraduate text, begins sterochemistry with this reaction.",
      "benefactors": "Christopher Ingold and Edward Hughes developed the SN1/SN2 mechanistic framework in a landmark series of papers (1935–1940). Emil Fischer's stereochemical conventions provided the language. Saul Winstein at UCLA extended the framework with neighbouring group participation, clarifying the limits of simple inversion.",
      "insight": "NGP preserves configuration before and after the SN2 inversion step.",
      "industry": "SN2 reactions are among the most used transformations in pharmaceutical synthesis. Asymmetric SN2 routes (chiral phase-transfer catalysts, chiral leaving groups) produce single-enantiomer drugs at hundreds of tonnes per year. Understanding inversion vs. retention is required for FDA approval of any chiral drug."
    },
    "atoms": [
      {
        "type": "Br",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "COOH",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "C",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "R",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "ngp",
      "filter_l",
      "mirror",
      "ngp"
    ],
    "hintText": "2-Bromosuccinate — CIP priority: Br(1) > COOH(2) > C(3) > H(4). Trace backwards through [ngp → filter_l → mirror → ngp]: launch (S) to reach receptor (R).",
    "invariantTag": "CHIRALITY",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "NGP preserves configuration before and after the SN2 inversion step.",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 255
  },
  {
    "id": 51,
    "act": 6,
    "mode": "DUAL_CENTER",
    "title": "Pasteur’s Complete Tartrate",
    "subtitle": "Two Stereocenters · C2 & C3",
    "compound": "Tartaric Acid (HOOC–CHOH–CHOH–COOH)",
    "narrative": [
      "NEW MODE — TRUE DUAL-CENTER STEREOCENTERS & POLARIMETER GATE!",
      "Tartaric acid has TWO chiral carbons! Right now you hold (2R,3S) — a MESO compound!",
      "Notice the internal mirror plane σ: C2 and C3 cancel → [α]_D = 0° (Polarimeter REJECTS it!).",
      "Press [TAB] to pick C3, [Q] to invert it into active (2R,3R)-(+)-Tartaric Acid!"
    ],
    "codex": {
      "title": "Pasteur’s Complete Tartrate · Dual-Center Stereochemistry",
      "text": "Tartaric Acid (HOOC–CHOH–CHOH–COOH) contains two linked stereocenters (C2 and C3). Symmetric ends: (R,S) and (S,R) possess an internal mirror plane σ → OPTICALLY INACTIVE MESO ([α]_D = 0°)!",
      "benefactors": "Emil Fischer and Jacobus van ’t Hoff established multi-center diastereomer and meso theory.",
      "insight": "INVARIANT: Symmetric ends: (R,S) and (S,R) possess an internal mirror plane σ → OPTICALLY INACTIVE MESO ([α]_D = 0°)!",
      "industry": "Diastereomer separation is the workhorse of industrial chiral resolution via fractional crystallization."
    },
    "dualCenter": {
      "c1Atoms": [
        {
          "type": "OH",
          "x": 0.0,
          "y": -0.92,
          "z": 0.26
        },
        {
          "type": "COOH",
          "x": 0.84,
          "y": 0.48,
          "z": 0.34
        },
        {
          "type": "C",
          "x": -0.84,
          "y": 0.48,
          "z": 0.16
        },
        {
          "type": "H",
          "x": 0.0,
          "y": -0.06,
          "z": -0.96
        }
      ],
      "c2Atoms": [
        {
          "type": "OH",
          "x": 0.0,
          "y": -0.92,
          "z": 0.26
        },
        {
          "type": "C",
          "x": 0.84,
          "y": 0.48,
          "z": 0.34
        },
        {
          "type": "COOH",
          "x": -0.84,
          "y": 0.48,
          "z": 0.16
        },
        {
          "type": "H",
          "x": 0.0,
          "y": -0.06,
          "z": -0.96
        }
      ],
      "symmetricEnds": true
    },
    "lockChirality": "RR",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "polarimeter"
    ],
    "hintText": "Tartaric Acid (HOOC–CHOH–CHOH–COOH) — Press [TAB] to switch between C2 and C3, [Q] to invert active carbon. Symmetric ends: (R,S) and (S,R) possess an internal mirror plane σ → OPTICALLY INACTIVE MESO ([α]_D = 0°)! Build to reach RR.",
    "invariantTag": "DIASTEREOMER",
    "allowedMoves": [
      "rotate",
      "swap",
      "tab"
    ],
    "teachingMoment": "Meso compounds have chiral carbons yet an internal mirror plane σ makes them achiral ([α]_D = 0°)!",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 120
  },
  {
    "id": 52,
    "act": 6,
    "mode": "DUAL_CENTER",
    "title": "The Mirror Twin of Wine",
    "subtitle": "Pasteur’s Second Pile",
    "compound": "(2S,3S)-(−)-Tartaric Acid",
    "narrative": [
      "Enantiomers invert EVERY stereocenter: (2R,3R) ↔ (2S,3S)!",
      "Flipping only ONE center turns an enantiomer into an inactive MESO diastereomer.",
      "Invert BOTH C2 and C3 (use [TAB] + [Q]) to create (2S,3S) and pass the Polarimeter!"
    ],
    "codex": {
      "title": "The Mirror Twin of Wine · Dual-Center Stereochemistry",
      "text": "(2S,3S)-(−)-Tartaric Acid contains two linked stereocenters (C2 and C3). Symmetric ends: (R,S) and (S,R) possess an internal mirror plane σ → OPTICALLY INACTIVE MESO ([α]_D = 0°)!",
      "benefactors": "Emil Fischer and Jacobus van ’t Hoff established multi-center diastereomer and meso theory.",
      "insight": "INVARIANT: Symmetric ends: (R,S) and (S,R) possess an internal mirror plane σ → OPTICALLY INACTIVE MESO ([α]_D = 0°)!",
      "industry": "Diastereomer separation is the workhorse of industrial chiral resolution via fractional crystallization."
    },
    "dualCenter": {
      "c1Atoms": [
        {
          "type": "OH",
          "x": 0.0,
          "y": -0.92,
          "z": 0.26
        },
        {
          "type": "COOH",
          "x": 0.84,
          "y": 0.48,
          "z": 0.34
        },
        {
          "type": "C",
          "x": -0.84,
          "y": 0.48,
          "z": 0.16
        },
        {
          "type": "H",
          "x": 0.0,
          "y": -0.06,
          "z": -0.96
        }
      ],
      "c2Atoms": [
        {
          "type": "OH",
          "x": 0.0,
          "y": -0.92,
          "z": 0.26
        },
        {
          "type": "COOH",
          "x": 0.84,
          "y": 0.48,
          "z": 0.34
        },
        {
          "type": "C",
          "x": -0.84,
          "y": 0.48,
          "z": 0.16
        },
        {
          "type": "H",
          "x": 0.0,
          "y": -0.06,
          "z": -0.96
        }
      ],
      "symmetricEnds": true
    },
    "lockChirality": "SS",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "polarimeter"
    ],
    "hintText": "(2S,3S)-(−)-Tartaric Acid — Press [TAB] to switch between C2 and C3, [Q] to invert active carbon. Symmetric ends: (R,S) and (S,R) possess an internal mirror plane σ → OPTICALLY INACTIVE MESO ([α]_D = 0°)! Build to reach SS.",
    "invariantTag": "DIASTEREOMER",
    "allowedMoves": [
      "rotate",
      "swap",
      "tab"
    ],
    "teachingMoment": "Inverting BOTH centers gives the enantiomer; inverting ONE gives a diastereomer.",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 120
  },
  {
    "id": 53,
    "act": 6,
    "mode": "DUAL_CENTER",
    "title": "Finding the Meso Plane",
    "subtitle": "Internal Symmetry σ",
    "compound": "meso-Tartaric Acid (2R,3S)",
    "narrative": [
      "Now build the achiral MESO diastereomer on purpose!",
      "Because both ends carry identical COOH, OH, and H groups, (2R,3S) has an internal mirror σ.",
      "Invert ONE center ([Q]) until the amber σ-plane glows and [α]_D drops to 0.0°!"
    ],
    "codex": {
      "title": "Finding the Meso Plane · Dual-Center Stereochemistry",
      "text": "meso-Tartaric Acid (2R,3S) contains two linked stereocenters (C2 and C3). Symmetric ends: (R,S) and (S,R) possess an internal mirror plane σ → OPTICALLY INACTIVE MESO ([α]_D = 0°)!",
      "benefactors": "Emil Fischer and Jacobus van ’t Hoff established multi-center diastereomer and meso theory.",
      "insight": "INVARIANT: Symmetric ends: (R,S) and (S,R) possess an internal mirror plane σ → OPTICALLY INACTIVE MESO ([α]_D = 0°)!",
      "industry": "Diastereomer separation is the workhorse of industrial chiral resolution via fractional crystallization."
    },
    "dualCenter": {
      "c1Atoms": [
        {
          "type": "OH",
          "x": 0.0,
          "y": -0.92,
          "z": 0.26
        },
        {
          "type": "COOH",
          "x": 0.84,
          "y": 0.48,
          "z": 0.34
        },
        {
          "type": "C",
          "x": -0.84,
          "y": 0.48,
          "z": 0.16
        },
        {
          "type": "H",
          "x": 0.0,
          "y": -0.06,
          "z": -0.96
        }
      ],
      "c2Atoms": [
        {
          "type": "OH",
          "x": 0.0,
          "y": -0.92,
          "z": 0.26
        },
        {
          "type": "COOH",
          "x": 0.84,
          "y": 0.48,
          "z": 0.34
        },
        {
          "type": "C",
          "x": -0.84,
          "y": 0.48,
          "z": 0.16
        },
        {
          "type": "H",
          "x": 0.0,
          "y": -0.06,
          "z": -0.96
        }
      ],
      "symmetricEnds": true
    },
    "lockChirality": "MESO",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [],
    "hintText": "meso-Tartaric Acid (2R,3S) — Press [TAB] to switch between C2 and C3, [Q] to invert active carbon. Symmetric ends: (R,S) and (S,R) possess an internal mirror plane σ → OPTICALLY INACTIVE MESO ([α]_D = 0°)! Build to reach MESO.",
    "invariantTag": "DIASTEREOMER",
    "allowedMoves": [
      "rotate",
      "swap",
      "tab"
    ],
    "teachingMoment": "When C2 = (R) and C3 = (S) on a symmetric backbone, the top half mirrors the bottom half: MESO!",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 0
  },
  {
    "id": 54,
    "act": 6,
    "mode": "DUAL_CENTER",
    "title": "2,3-Dibromobutane",
    "subtitle": "Halogenated Meso Classic",
    "compound": "(2R,3R)-2,3-Dibromobutane",
    "narrative": [
      "Adding Br₂ across trans-2-butene yields meso-2,3-dibromobutane ([α]_D = 0°)!",
      "Adding Br₂ across cis-2-butene yields the optically active (2R,3R)/(2S,3S) pair.",
      "Escape the MESO trap ([TAB] + [Q]) to pass Polarimeter AND HPLC (R,R)!"
    ],
    "codex": {
      "title": "2,3-Dibromobutane · Dual-Center Stereochemistry",
      "text": "(2R,3R)-2,3-Dibromobutane contains two linked stereocenters (C2 and C3). Symmetric ends: (R,S) and (S,R) possess an internal mirror plane σ → OPTICALLY INACTIVE MESO ([α]_D = 0°)!",
      "benefactors": "Emil Fischer and Jacobus van ’t Hoff established multi-center diastereomer and meso theory.",
      "insight": "INVARIANT: Symmetric ends: (R,S) and (S,R) possess an internal mirror plane σ → OPTICALLY INACTIVE MESO ([α]_D = 0°)!",
      "industry": "Diastereomer separation is the workhorse of industrial chiral resolution via fractional crystallization."
    },
    "dualCenter": {
      "c1Atoms": [
        {
          "type": "Br",
          "x": 0.0,
          "y": -0.92,
          "z": 0.26
        },
        {
          "type": "CH3",
          "x": 0.84,
          "y": 0.48,
          "z": 0.34
        },
        {
          "type": "C",
          "x": -0.84,
          "y": 0.48,
          "z": 0.16
        },
        {
          "type": "H",
          "x": 0.0,
          "y": -0.06,
          "z": -0.96
        }
      ],
      "c2Atoms": [
        {
          "type": "Br",
          "x": 0.0,
          "y": -0.92,
          "z": 0.26
        },
        {
          "type": "C",
          "x": 0.84,
          "y": 0.48,
          "z": 0.34
        },
        {
          "type": "CH3",
          "x": -0.84,
          "y": 0.48,
          "z": 0.16
        },
        {
          "type": "H",
          "x": 0.0,
          "y": -0.06,
          "z": -0.96
        }
      ],
      "symmetricEnds": true
    },
    "lockChirality": "RR",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "polarimeter",
      "filter_r"
    ],
    "hintText": "(2R,3R)-2,3-Dibromobutane — Press [TAB] to switch between C2 and C3, [Q] to invert active carbon. Symmetric ends: (R,S) and (S,R) possess an internal mirror plane σ → OPTICALLY INACTIVE MESO ([α]_D = 0°)! Build to reach RR.",
    "invariantTag": "DIASTEREOMER",
    "allowedMoves": [
      "rotate",
      "swap",
      "tab"
    ],
    "teachingMoment": "Polarimeter blocks MESO; HPLC (R) selects (2R,3R) over (2S,3S).",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 440
  },
  {
    "id": 55,
    "act": 6,
    "mode": "DUAL_CENTER",
    "title": "2,3-Butanediol Fermentation",
    "subtitle": "Bio-Refinery Stereoisomers",
    "compound": "(2S,3S)-2,3-Butanediol",
    "narrative": [
      "Microbes ferment plant sugars into chiral 2,3-butanediol for green solvents.",
      "Polarimeter rejects MESO; HPLC (S) selects ONLY (2S,3S)!",
      "Build (2S,3S) across both centers."
    ],
    "codex": {
      "title": "2,3-Butanediol Fermentation · Dual-Center Stereochemistry",
      "text": "(2S,3S)-2,3-Butanediol contains two linked stereocenters (C2 and C3). Symmetric ends: (R,S) and (S,R) possess an internal mirror plane σ → OPTICALLY INACTIVE MESO ([α]_D = 0°)!",
      "benefactors": "Emil Fischer and Jacobus van ’t Hoff established multi-center diastereomer and meso theory.",
      "insight": "INVARIANT: Symmetric ends: (R,S) and (S,R) possess an internal mirror plane σ → OPTICALLY INACTIVE MESO ([α]_D = 0°)!",
      "industry": "Diastereomer separation is the workhorse of industrial chiral resolution via fractional crystallization."
    },
    "dualCenter": {
      "c1Atoms": [
        {
          "type": "OH",
          "x": 0.0,
          "y": -0.92,
          "z": 0.26
        },
        {
          "type": "C",
          "x": 0.84,
          "y": 0.48,
          "z": 0.34
        },
        {
          "type": "CH3",
          "x": -0.84,
          "y": 0.48,
          "z": 0.16
        },
        {
          "type": "H",
          "x": 0.0,
          "y": -0.06,
          "z": -0.96
        }
      ],
      "c2Atoms": [
        {
          "type": "OH",
          "x": 0.0,
          "y": -0.92,
          "z": 0.26
        },
        {
          "type": "CH3",
          "x": 0.84,
          "y": 0.48,
          "z": 0.34
        },
        {
          "type": "C",
          "x": -0.84,
          "y": 0.48,
          "z": 0.16
        },
        {
          "type": "H",
          "x": 0.0,
          "y": -0.06,
          "z": -0.96
        }
      ],
      "symmetricEnds": true
    },
    "lockChirality": "SS",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "polarimeter",
      "filter_l"
    ],
    "hintText": "(2S,3S)-2,3-Butanediol — Press [TAB] to switch between C2 and C3, [Q] to invert active carbon. Symmetric ends: (R,S) and (S,R) possess an internal mirror plane σ → OPTICALLY INACTIVE MESO ([α]_D = 0°)! Build to reach SS.",
    "invariantTag": "DIASTEREOMER",
    "allowedMoves": [
      "rotate",
      "swap",
      "tab"
    ],
    "teachingMoment": "Three stereoisomers exist for symmetric 2-center molecules: (R,R), (S,S), and meso.",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 130
  },
  {
    "id": 56,
    "act": 6,
    "mode": "DUAL_CENTER",
    "title": "L-Threonine — No Meso!",
    "subtitle": "Asymmetric Ends Break σ",
    "compound": "L-Threonine ((2S,3R)-2-amino-3-hydroxybutanoic acid)",
    "narrative": [
      "WHY IS THERE NO MESO THREONINE?",
      "C2 carries NH₂ & COOH, while C3 carries OH & CH₃ — the two halves CANNOT mirror each other!",
      "Therefore (2S,3R) is 100% OPTICALLY ACTIVE and passes the Polarimeter!",
      "Build natural L-Threonine: C2 = (S), C3 = (R)!"
    ],
    "codex": {
      "title": "L-Threonine — No Meso! · Dual-Center Stereochemistry",
      "text": "L-Threonine ((2S,3R)-2-amino-3-hydroxybutanoic acid) contains two linked stereocenters (C2 and C3). Asymmetric ends: NO meso plane — all 4 diastereomers/enantiomers are optically active!",
      "benefactors": "Emil Fischer and Jacobus van ’t Hoff established multi-center diastereomer and meso theory.",
      "insight": "INVARIANT: Asymmetric ends: NO meso plane — all 4 diastereomers/enantiomers are optically active!",
      "industry": "Diastereomer separation is the workhorse of industrial chiral resolution via fractional crystallization."
    },
    "dualCenter": {
      "c1Atoms": [
        {
          "type": "NH2",
          "x": 0.0,
          "y": -0.92,
          "z": 0.26
        },
        {
          "type": "COOH",
          "x": 0.84,
          "y": 0.48,
          "z": 0.34
        },
        {
          "type": "C",
          "x": -0.84,
          "y": 0.48,
          "z": 0.16
        },
        {
          "type": "H",
          "x": 0.0,
          "y": -0.06,
          "z": -0.96
        }
      ],
      "c2Atoms": [
        {
          "type": "OH",
          "x": 0.0,
          "y": -0.92,
          "z": 0.26
        },
        {
          "type": "CH3",
          "x": 0.84,
          "y": 0.48,
          "z": 0.34
        },
        {
          "type": "C",
          "x": -0.84,
          "y": 0.48,
          "z": 0.16
        },
        {
          "type": "H",
          "x": 0.0,
          "y": -0.06,
          "z": -0.96
        }
      ],
      "symmetricEnds": false
    },
    "lockChirality": "SR",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "polarimeter"
    ],
    "hintText": "L-Threonine ((2S,3R)-2-amino-3-hydroxybutanoic acid) — Press [TAB] to switch between C2 and C3, [Q] to invert active carbon. Asymmetric ends: NO meso plane — all 4 diastereomers/enantiomers are optically active! Build to reach SR.",
    "invariantTag": "DIASTEREOMER",
    "allowedMoves": [
      "rotate",
      "swap",
      "tab"
    ],
    "teachingMoment": "Asymmetric ends prevent an internal mirror plane — all 4 isomers (R,R), (S,S), (R,S), (S,R) are active!",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 283
  },
  {
    "id": 57,
    "act": 6,
    "mode": "DUAL_CENTER",
    "title": "D-Erythrose Sugar",
    "subtitle": "Tetrose Diastereomers",
    "compound": "D-Erythrose ((2R,3R)-2,3,4-trihydroxybutanal)",
    "narrative": [
      "Aldotetroses have aldehyde (−CHO) at C1 and alcohol (−CH₂OH) at C4: asymmetric ends!",
      "D-Erythrose is (2R,3R); D-Threose is its diastereomer (2S,3R).",
      "Flip C2 from (S) → (R) to transform Threose into D-Erythrose!"
    ],
    "codex": {
      "title": "D-Erythrose Sugar · Dual-Center Stereochemistry",
      "text": "D-Erythrose ((2R,3R)-2,3,4-trihydroxybutanal) contains two linked stereocenters (C2 and C3). Asymmetric ends: NO meso plane — all 4 diastereomers/enantiomers are optically active!",
      "benefactors": "Emil Fischer and Jacobus van ’t Hoff established multi-center diastereomer and meso theory.",
      "insight": "INVARIANT: Asymmetric ends: NO meso plane — all 4 diastereomers/enantiomers are optically active!",
      "industry": "Diastereomer separation is the workhorse of industrial chiral resolution via fractional crystallization."
    },
    "dualCenter": {
      "c1Atoms": [
        {
          "type": "OH",
          "x": 0.0,
          "y": -0.92,
          "z": 0.26
        },
        {
          "type": "C",
          "x": 0.84,
          "y": 0.48,
          "z": 0.34
        },
        {
          "type": "CHO",
          "x": -0.84,
          "y": 0.48,
          "z": 0.16
        },
        {
          "type": "H",
          "x": 0.0,
          "y": -0.06,
          "z": -0.96
        }
      ],
      "c2Atoms": [
        {
          "type": "OH",
          "x": 0.0,
          "y": -0.92,
          "z": 0.26
        },
        {
          "type": "CH2OH",
          "x": 0.84,
          "y": 0.48,
          "z": 0.34
        },
        {
          "type": "C",
          "x": -0.84,
          "y": 0.48,
          "z": 0.16
        },
        {
          "type": "H",
          "x": 0.0,
          "y": -0.06,
          "z": -0.96
        }
      ],
      "symmetricEnds": false
    },
    "lockChirality": "RR",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "polarimeter"
    ],
    "hintText": "D-Erythrose ((2R,3R)-2,3,4-trihydroxybutanal) — Press [TAB] to switch between C2 and C3, [Q] to invert active carbon. Asymmetric ends: NO meso plane — all 4 diastereomers/enantiomers are optically active! Build to reach RR.",
    "invariantTag": "DIASTEREOMER",
    "allowedMoves": [
      "rotate",
      "swap",
      "tab"
    ],
    "teachingMoment": "Epimers are diastereomers differing at exactly ONE of multiple stereocenters.",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 315
  },
  {
    "id": 58,
    "act": 6,
    "mode": "DUAL_CENTER",
    "title": "D-Threose Epimer",
    "subtitle": "One Center Flipped",
    "compound": "D-Threose ((2S,3R)-2,3,4-trihydroxybutanal)",
    "narrative": [
      "Starting from D-Erythrose (2R,3R), invert ONLY C2 to synthesize its C2-epimer D-Threose (2S,3R)!",
      "Diastereomers have DIFFERENT melting points, solubilities, and biological tastes."
    ],
    "codex": {
      "title": "D-Threose Epimer · Dual-Center Stereochemistry",
      "text": "D-Threose ((2S,3R)-2,3,4-trihydroxybutanal) contains two linked stereocenters (C2 and C3). Asymmetric ends: NO meso plane — all 4 diastereomers/enantiomers are optically active!",
      "benefactors": "Emil Fischer and Jacobus van ’t Hoff established multi-center diastereomer and meso theory.",
      "insight": "INVARIANT: Asymmetric ends: NO meso plane — all 4 diastereomers/enantiomers are optically active!",
      "industry": "Diastereomer separation is the workhorse of industrial chiral resolution via fractional crystallization."
    },
    "dualCenter": {
      "c1Atoms": [
        {
          "type": "OH",
          "x": 0.0,
          "y": -0.92,
          "z": 0.26
        },
        {
          "type": "CHO",
          "x": 0.84,
          "y": 0.48,
          "z": 0.34
        },
        {
          "type": "C",
          "x": -0.84,
          "y": 0.48,
          "z": 0.16
        },
        {
          "type": "H",
          "x": 0.0,
          "y": -0.06,
          "z": -0.96
        }
      ],
      "c2Atoms": [
        {
          "type": "OH",
          "x": 0.0,
          "y": -0.92,
          "z": 0.26
        },
        {
          "type": "CH2OH",
          "x": 0.84,
          "y": 0.48,
          "z": 0.34
        },
        {
          "type": "C",
          "x": -0.84,
          "y": 0.48,
          "z": 0.16
        },
        {
          "type": "H",
          "x": 0.0,
          "y": -0.06,
          "z": -0.96
        }
      ],
      "symmetricEnds": false
    },
    "lockChirality": "SR",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "polarimeter"
    ],
    "hintText": "D-Threose ((2S,3R)-2,3,4-trihydroxybutanal) — Press [TAB] to switch between C2 and C3, [Q] to invert active carbon. Asymmetric ends: NO meso plane — all 4 diastereomers/enantiomers are optically active! Build to reach SR.",
    "invariantTag": "DIASTEREOMER",
    "allowedMoves": [
      "rotate",
      "swap",
      "tab"
    ],
    "teachingMoment": "Unlike enantiomers, diastereomers have distinct physical properties and separate on ordinary silica!",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 123
  },
  {
    "id": 59,
    "act": 6,
    "mode": "DUAL_CENTER",
    "title": "L-Isoleucine Biosynthesis",
    "subtitle": "Branched Protein Residue",
    "compound": "L-Isoleucine ((2S,3S)-2-amino-3-methylpentanoic acid)",
    "narrative": [
      "L-Isoleucine has two chiral carbons: C2 is (S) and its sec-butyl C3 is ALSO (S)!",
      "Notice C3 CIP: C2-backbone(1) > Ethyl(2) > Methyl(3) > H(4).",
      "Invert C3 ([TAB] + [Q]) to make (2S,3S) and pass both Polarimeter & HPLC (S)!"
    ],
    "codex": {
      "title": "L-Isoleucine Biosynthesis · Dual-Center Stereochemistry",
      "text": "L-Isoleucine ((2S,3S)-2-amino-3-methylpentanoic acid) contains two linked stereocenters (C2 and C3). Asymmetric ends: NO meso plane — all 4 diastereomers/enantiomers are optically active!",
      "benefactors": "Emil Fischer and Jacobus van ’t Hoff established multi-center diastereomer and meso theory.",
      "insight": "INVARIANT: Asymmetric ends: NO meso plane — all 4 diastereomers/enantiomers are optically active!",
      "industry": "Diastereomer separation is the workhorse of industrial chiral resolution via fractional crystallization."
    },
    "dualCenter": {
      "c1Atoms": [
        {
          "type": "NH2",
          "x": 0.0,
          "y": -0.92,
          "z": 0.26
        },
        {
          "type": "C",
          "x": 0.84,
          "y": 0.48,
          "z": 0.34
        },
        {
          "type": "COOH",
          "x": -0.84,
          "y": 0.48,
          "z": 0.16
        },
        {
          "type": "H",
          "x": 0.0,
          "y": -0.06,
          "z": -0.96
        }
      ],
      "c2Atoms": [
        {
          "type": "C",
          "x": 0.0,
          "y": -0.92,
          "z": 0.26
        },
        {
          "type": "Et",
          "x": 0.84,
          "y": 0.48,
          "z": 0.34
        },
        {
          "type": "CH3",
          "x": -0.84,
          "y": 0.48,
          "z": 0.16
        },
        {
          "type": "H",
          "x": 0.0,
          "y": -0.06,
          "z": -0.96
        }
      ],
      "symmetricEnds": false
    },
    "lockChirality": "SS",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "polarimeter",
      "filter_l"
    ],
    "hintText": "L-Isoleucine ((2S,3S)-2-amino-3-methylpentanoic acid) — Press [TAB] to switch between C2 and C3, [Q] to invert active carbon. Asymmetric ends: NO meso plane — all 4 diastereomers/enantiomers are optically active! Build to reach SS.",
    "invariantTag": "DIASTEREOMER",
    "allowedMoves": [
      "rotate",
      "swap",
      "tab"
    ],
    "teachingMoment": "Both C2 and C3 must be (S) to distinguish natural L-Isoleucine from allo-Isoleucine (2S,3R).",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 124
  },
  {
    "id": 60,
    "act": 6,
    "mode": "DUAL_CENTER",
    "title": "Tartrate Through SN2",
    "subtitle": "Dual-Center Inversion",
    "compound": "(2R,3R)-Tartrate via SN2",
    "narrative": [
      "Beamline: Polarimeter → Global Mirror (inverts both centers: RR ↔ SS).",
      "To arrive (2R,3R), build active (2S,3S) so it passes the Polarimeter and mirrors to (2R,3R)!"
    ],
    "codex": {
      "title": "Tartrate Through SN2 · Dual-Center Stereochemistry",
      "text": "(2R,3R)-Tartrate via SN2 contains two linked stereocenters (C2 and C3). Symmetric ends: (R,S) and (S,R) possess an internal mirror plane σ → OPTICALLY INACTIVE MESO ([α]_D = 0°)!",
      "benefactors": "Emil Fischer and Jacobus van ’t Hoff established multi-center diastereomer and meso theory.",
      "insight": "INVARIANT: Symmetric ends: (R,S) and (S,R) possess an internal mirror plane σ → OPTICALLY INACTIVE MESO ([α]_D = 0°)!",
      "industry": "Diastereomer separation is the workhorse of industrial chiral resolution via fractional crystallization."
    },
    "dualCenter": {
      "c1Atoms": [
        {
          "type": "OH",
          "x": 0.0,
          "y": -0.92,
          "z": 0.26
        },
        {
          "type": "COOH",
          "x": 0.84,
          "y": 0.48,
          "z": 0.34
        },
        {
          "type": "C",
          "x": -0.84,
          "y": 0.48,
          "z": 0.16
        },
        {
          "type": "H",
          "x": 0.0,
          "y": -0.06,
          "z": -0.96
        }
      ],
      "c2Atoms": [
        {
          "type": "OH",
          "x": 0.0,
          "y": -0.92,
          "z": 0.26
        },
        {
          "type": "C",
          "x": 0.84,
          "y": 0.48,
          "z": 0.34
        },
        {
          "type": "COOH",
          "x": -0.84,
          "y": 0.48,
          "z": 0.16
        },
        {
          "type": "H",
          "x": 0.0,
          "y": -0.06,
          "z": -0.96
        }
      ],
      "symmetricEnds": true
    },
    "lockChirality": "RR",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "polarimeter",
      "mirror"
    ],
    "hintText": "(2R,3R)-Tartrate via SN2 — Press [TAB] to switch between C2 and C3, [Q] to invert active carbon. Symmetric ends: (R,S) and (S,R) possess an internal mirror plane σ → OPTICALLY INACTIVE MESO ([α]_D = 0°)! Build to reach RR.",
    "invariantTag": "DIASTEREOMER",
    "allowedMoves": [
      "rotate",
      "swap",
      "tab"
    ],
    "teachingMoment": "Global reflection maps (2S,3S) → (2R,3R) while mapping MESO onto itself!",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 120
  },
  {
    "id": 61,
    "act": 6,
    "mode": "DUAL_CENTER",
    "title": "Chloromalic Diastereomer",
    "subtitle": "Asymmetric Halo-Diacid",
    "compound": "(2R,3S)-3-Chloromalic Acid",
    "narrative": [
      "C2 carries OH while C3 carries Cl — breaking the symmetry plane!",
      "NGP Retention preserves (2R,3S) cleanly past the Polarimeter.",
      "Switch C2 to (R) while keeping C3 at (S)."
    ],
    "codex": {
      "title": "Chloromalic Diastereomer · Dual-Center Stereochemistry",
      "text": "(2R,3S)-3-Chloromalic Acid contains two linked stereocenters (C2 and C3). Asymmetric ends: NO meso plane — all 4 diastereomers/enantiomers are optically active!",
      "benefactors": "Emil Fischer and Jacobus van ’t Hoff established multi-center diastereomer and meso theory.",
      "insight": "INVARIANT: Asymmetric ends: NO meso plane — all 4 diastereomers/enantiomers are optically active!",
      "industry": "Diastereomer separation is the workhorse of industrial chiral resolution via fractional crystallization."
    },
    "dualCenter": {
      "c1Atoms": [
        {
          "type": "OH",
          "x": 0.0,
          "y": -0.92,
          "z": 0.26
        },
        {
          "type": "C",
          "x": 0.84,
          "y": 0.48,
          "z": 0.34
        },
        {
          "type": "COOH",
          "x": -0.84,
          "y": 0.48,
          "z": 0.16
        },
        {
          "type": "H",
          "x": 0.0,
          "y": -0.06,
          "z": -0.96
        }
      ],
      "c2Atoms": [
        {
          "type": "Cl",
          "x": 0.0,
          "y": -0.92,
          "z": 0.26
        },
        {
          "type": "C",
          "x": 0.84,
          "y": 0.48,
          "z": 0.34
        },
        {
          "type": "COOH",
          "x": -0.84,
          "y": 0.48,
          "z": 0.16
        },
        {
          "type": "H",
          "x": 0.0,
          "y": -0.06,
          "z": -0.96
        }
      ],
      "symmetricEnds": false
    },
    "lockChirality": "RS",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "polarimeter",
      "ngp"
    ],
    "hintText": "(2R,3S)-3-Chloromalic Acid — Press [TAB] to switch between C2 and C3, [Q] to invert active carbon. Asymmetric ends: NO meso plane — all 4 diastereomers/enantiomers are optically active! Build to reach RS.",
    "invariantTag": "DIASTEREOMER",
    "allowedMoves": [
      "rotate",
      "swap",
      "tab"
    ],
    "teachingMoment": "Substituting one OH for Cl destroys the meso mirror plane, restoring optical activity!",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 210
  },
  {
    "id": 62,
    "act": 6,
    "mode": "DUAL_CENTER",
    "title": "Vitamin C (L-Ascorbic Acid)",
    "subtitle": "Szent-Györgyi · Nobel 1937",
    "compound": "L-Ascorbic Acid ((4R,5S) Lactone)",
    "narrative": [
      "Vitamin C (L-Ascorbic Acid) has two stereocenters: C4 is (R) and C5 is (S)!",
      "Notice C4 has ring-O/carbonyl vs C5 has CH₂OH — asymmetric ends, zero meso plane.",
      "Build (4R,5S) to lock essential Vitamin C!"
    ],
    "codex": {
      "title": "Vitamin C (L-Ascorbic Acid) · Dual-Center Stereochemistry",
      "text": "L-Ascorbic Acid ((4R,5S) Lactone) contains two linked stereocenters (C2 and C3). Asymmetric ends: NO meso plane — all 4 diastereomers/enantiomers are optically active!",
      "benefactors": "Emil Fischer and Jacobus van ’t Hoff established multi-center diastereomer and meso theory.",
      "insight": "INVARIANT: Asymmetric ends: NO meso plane — all 4 diastereomers/enantiomers are optically active!",
      "industry": "Diastereomer separation is the workhorse of industrial chiral resolution via fractional crystallization."
    },
    "dualCenter": {
      "c1Atoms": [
        {
          "type": "OH",
          "x": 0.0,
          "y": -0.92,
          "z": 0.26
        },
        {
          "type": "C",
          "x": 0.84,
          "y": 0.48,
          "z": 0.34
        },
        {
          "type": "COOH",
          "x": -0.84,
          "y": 0.48,
          "z": 0.16
        },
        {
          "type": "H",
          "x": 0.0,
          "y": -0.06,
          "z": -0.96
        }
      ],
      "c2Atoms": [
        {
          "type": "OH",
          "x": 0.0,
          "y": -0.92,
          "z": 0.26
        },
        {
          "type": "CH2OH",
          "x": 0.84,
          "y": 0.48,
          "z": 0.34
        },
        {
          "type": "C",
          "x": -0.84,
          "y": 0.48,
          "z": 0.16
        },
        {
          "type": "H",
          "x": 0.0,
          "y": -0.06,
          "z": -0.96
        }
      ],
      "symmetricEnds": false
    },
    "lockChirality": "RS",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "polarimeter",
      "ngp"
    ],
    "hintText": "L-Ascorbic Acid ((4R,5S) Lactone) — Press [TAB] to switch between C2 and C3, [Q] to invert active carbon. Asymmetric ends: NO meso plane — all 4 diastereomers/enantiomers are optically active! Build to reach RS.",
    "invariantTag": "DIASTEREOMER",
    "allowedMoves": [
      "rotate",
      "swap",
      "tab"
    ],
    "teachingMoment": "Both stereocenters of Vitamin C are biologically essential; its enantiomer is inactive.",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 210
  },
  {
    "id": 63,
    "act": 7,
    "mode": "TETRA_3D",
    "title": "The Deuterium Isotope",
    "subtitle": "Mass Number Breaks Z Ties",
    "compound": "(R)-[1-²H]-Ethanol (Chiral by Isotope!)",
    "narrative": [
      "Ordinary ethanol (CH₃CH₂OH) is achiral — until you replace ONE H with Deuterium (²H)!",
      "IUPAC CIP Rule 2: Same atomic number (Z=1)? Heavier MASS NUMBER wins: D(2) > H(1)!",
      "CIP: OH(1) > CH₃(2) > D(3) > H(4). Deliver (R)-[1-²H]-Ethanol!"
    ],
    "codex": {
      "title": "Deuterium Isotope Chirality — Enzyme Stereospecificity Proof",
      "text": "In 1953, Westheimer, Vennesland & Loewus replaced one methylene hydrogen of ethanol with deuterium (²H) and proved that alcohol dehydrogenase removes ONLY the pro-R hydrogen — never the pro-S! Isotopic mass breaks the CIP tie (D > H).",
      "benefactors": "Birgit Vennesland pioneered enzymatic isotope tracing at the University of Chicago.",
      "insight": "INVARIANT: CIP Rule 2 resolves identical atomic numbers by higher atomic mass (³H > ²H > ¹H).",
      "industry": "Deuterated pharmaceuticals slow metabolic breakdown cleanly via the kinetic isotope effect."
    },
    "atoms": [
      {
        "type": "OH",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "D",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "CH3",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "R",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [],
    "hintText": "(R)-[1-²H]-Ethanol (Chiral by Isotope!) — CIP priority: OH(1) > CH3(2) > D(3) > H(4). Target receptor requires (R).",
    "invariantTag": "CHIRALITY",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "CIP Rule 2: when atomic number Z ties, heavier isotope mass wins (D > H)!",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 3
  },
  {
    "id": 64,
    "act": 7,
    "mode": "TETRA_3D",
    "title": "Sphere-2 Carbon Showdown",
    "subtitle": "All Four Bonds Are Carbon? Almost!",
    "compound": "Cyanohydrin Acid Motif",
    "narrative": [
      "ULTIMATE CIP TIE-BREAKER: ALL FOUR groups attach via CARBON (Z=6)!",
      "Compare sphere-2 atoms in descending order (with ghost atoms for multiple bonds):",
      "COOH (O,O,O) > CHO (O,O,H) > CH₂OH (O,H,H) > CN (N,N,N)!",
      "Yes — CH₂OH beats CN because one Oxygen (8) beats three Nitrogens (7)! Build (S)!"
    ],
    "codex": {
      "title": "CIP Sphere-2 First-Point-of-Difference Rule",
      "text": "A common undergraduate trap is assuming triple-bonded -CN beats -CH₂OH. In true IUPAC CIP, you compare the HIGHEST-Z atom at sphere 2 first: -CH₂OH attaches to (O,H,H) while -CN attaches to (N,N,N). Because O(8) > N(7) at the first point of difference, -CH₂OH outranks -CN!",
      "benefactors": "Vladimir Prelog (Nobel 1975) refined the hierarchical digraph rules into modern IUPAC blue-book precision.",
      "insight": "INVARIANT: First point of difference — compare the single highest Z in sphere 2, NOT the sum of Z!",
      "industry": "Automated cheminformatics engines (RDKit, PubChem) run this exact digraph comparison on 100M+ structures."
    },
    "atoms": [
      {
        "type": "COOH",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "CHO",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "CH2OH",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "CN",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "S",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [],
    "hintText": "Cyanohydrin Acid Motif — CIP priority: COOH(1) > CHO(2) > CH2OH(3) > CN(4). Target receptor requires (S).",
    "invariantTag": "CHIRALITY",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "First point of difference: CH₂OH (O,H,H) beats CN (N,N,N) because O(8) > N(7)!",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 240
  },
  {
    "id": 65,
    "act": 7,
    "mode": "TETRA_3D",
    "title": "Halogen Ladder",
    "subtitle": "Bromochlorofluoromethane",
    "compound": "(S)-Bromochlorofluoromethane",
    "narrative": [
      "The textbook benchmark of chirality: one carbon bound to Br, Cl, F, and H!",
      "CIP: Br(35) > Cl(17) > F(9) > H(1).",
      "HPLC (R) passes (R), then SN2 inverts it to (S)!"
    ],
    "codex": {
      "title": "Bromochlorofluoromethane — Simplest Chiral Haloalkane",
      "text": "First resolved in 1893 and studied for parity-violating energy differences between enantiomers using high-resolution infrared lasers, CHBrClF is the gold-standard molecule for testing fundamental chiral physics.",
      "benefactors": "Jeanne Crassous and colleagues measured CHBrClF parity bounds to parts per 10¹³.",
      "insight": "INVARIANT: Pure atomic-number progression Br(35) > Cl(17) > F(9) > H(1).",
      "industry": "Chiral fluorinated organics appear in ~25% of modern pharmaceuticals and liquid-crystal displays."
    },
    "atoms": [
      {
        "type": "Br",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "F",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "Cl",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "S",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "filter_r",
      "mirror"
    ],
    "hintText": "(S)-Bromochlorofluoromethane — CIP priority: Br(1) > Cl(2) > F(3) > H(4). Trace backwards through [filter_r → mirror]: launch (R) to reach receptor (S).",
    "invariantTag": "CHIRALITY",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Br(35) > Cl(17) > F(9) > H(1) — pure periodic-table atomic number ordering.",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 16
  },
  {
    "id": 66,
    "act": 7,
    "mode": "TETRA_3D",
    "title": "Asymmetric Hydrogenation",
    "subtitle": "William Knowles · Monsanto, 1968",
    "compound": "L-DOPA ((S)-3,4-dihydroxyphenylalanine)",
    "narrative": [
      "1968. William Knowles wins the 2001 Nobel by synthesizing pure L-DOPA catalytically!",
      "A single chiral rhodium ligand creates >95% (S) without wasting half the batch.",
      "Deliver neutral zwitterion (pH 7, charge 0) L-DOPA through HPLC (S) & NGP!"
    ],
    "codex": {
      "title": "Asymmetric Carbonyl Reduction — CBS Catalyst and Noyori",
      "text": "The Corey-Bakshi-Shibata (CBS) reduction (1987) and Noyori's asymmetric hydrogenation (1980s, Nobel 2001) create chiral alcohols from prochiral ketones with >95% ee. In Solomon's Organic Chemistry (Chapter 12), asymmetric synthesis is presented as the pinnacle of stereoselective chemistry — making one enantiomer without resolving a racemate. The CBS catalyst uses a chiral oxazaborolidine derived from L-proline; Noyori's catalyst uses BINAP-Ru. Both operate by blocking one prochiral face.",
      "benefactors": "Elias James Corey at Harvard developed the CBS reduction (Nobel 1990). Ryoji Noyori at Nagoya developed BINAP-Ru (Nobel 2001). Barry Sharpless developed asymmetric epoxidation (Nobel 2001). The three 2001 Nobel laureates in Chemistry were all chiral catalyst designers — the only time the Nobel recognised a single sub-field three ways simultaneously.",
      "insight": "Asymmetric catalysis avoids discarding 50% of a racemate — green stereochemistry at scale.",
      "industry": "Asymmetric reduction is used to manufacture: L-DOPA (Parkinson's), menthol (3000 t/year), diltiazem (heart drug), and (S)-naproxen. The asymmetric synthesis market is $21B annually."
    },
    "atoms": [
      {
        "type": "NH2",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "COOH",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "Ph",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "S",
    "checkCharge": true,
    "lockCharge": 0,
    "inputCharge": 1,
    "pkaMode": 0,
    "gates": [
      "ph_base",
      "filter_l",
      "ngp"
    ],
    "hintText": "L-DOPA ((S)-3,4-dihydroxyphenylalanine) — CIP priority: NH2(1) > COOH(2) > Ph(3) > H(4). Trace backwards through [ph_base → filter_l → ngp]: launch (S) / charge +1 to reach receptor (S) / +0.",
    "invariantTag": "BOTH",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Asymmetric catalysis avoids discarding 50% of a racemate — green stereochemistry at scale.",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 131
  },
  {
    "id": 67,
    "act": 7,
    "mode": "TETRA_3D",
    "title": "Sharpless Epoxidation",
    "subtitle": "K. Barry Sharpless · MIT, 1980",
    "compound": "Chiral Glycidol Precursor",
    "narrative": [
      "Using Pasteur’s own (+)- or (−)-tartrate esters with titanium, Sharpless predicts epoxide hand with >90% ee!",
      "CIP: OCH₃(95) > CH₂OH(74) > Et(62) > H(10).",
      "NGP → SN2 → HPLC (R). Build (S) so SN2 lands squarely inside HPLC (R)!"
    ],
    "codex": {
      "title": "Asymmetric Carbonyl Reduction — CBS Catalyst and Noyori",
      "text": "The Corey-Bakshi-Shibata (CBS) reduction (1987) and Noyori's asymmetric hydrogenation (1980s, Nobel 2001) create chiral alcohols from prochiral ketones with >95% ee. In Solomon's Organic Chemistry (Chapter 12), asymmetric synthesis is presented as the pinnacle of stereoselective chemistry — making one enantiomer without resolving a racemate. The CBS catalyst uses a chiral oxazaborolidine derived from L-proline; Noyori's catalyst uses BINAP-Ru. Both operate by blocking one prochiral face.",
      "benefactors": "Elias James Corey at Harvard developed the CBS reduction (Nobel 1990). Ryoji Noyori at Nagoya developed BINAP-Ru (Nobel 2001). Barry Sharpless developed asymmetric epoxidation (Nobel 2001). The three 2001 Nobel laureates in Chemistry were all chiral catalyst designers — the only time the Nobel recognised a single sub-field three ways simultaneously.",
      "insight": "Pasteur’s 1848 tartrate crystals became the chiral catalyst ligands of the 1980s!",
      "industry": "Asymmetric reduction is used to manufacture: L-DOPA (Parkinson's), menthol (3000 t/year), diltiazem (heart drug), and (S)-naproxen. The asymmetric synthesis market is $21B annually."
    },
    "atoms": [
      {
        "type": "OCH3",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "CH2OH",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "Et",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "R",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "ngp",
      "mirror",
      "filter_r"
    ],
    "hintText": "Chiral Glycidol Precursor — CIP priority: OCH3(1) > CH2OH(2) > Et(3) > H(4). Trace backwards through [ngp → mirror → filter_r]: launch (S) to reach receptor (R).",
    "invariantTag": "CHIRALITY",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Pasteur’s 1848 tartrate crystals became the chiral catalyst ligands of the 1980s!",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 150
  },
  {
    "id": 68,
    "act": 7,
    "mode": "TETRA_3D",
    "title": "Organocatalysis",
    "subtitle": "Benjamin List & David MacMillan · Nobel 2021",
    "compound": "L-Proline Enamine Aldol Adduct",
    "narrative": [
      "2000. Simple metal-free L-Proline catalyzes asymmetric carbon-carbon bonds!",
      "CIP: OH(O=8) > CF₃(C→F,F,F) > CHO(C→O,O,H) > CH₃(C→H,H,H)!",
      "Notice CF₃ (F=9) outranks CHO (O=8)! Navigate SN2 → HPLC (R) → SN2 to land (S)."
    ],
    "codex": {
      "title": "Hertha Ayrton · Electric Arc, 1901",
      "text": "Hertha Ayrton was elected Fellow of the Physical Society in 1899 and proposed for Fellowship of the Royal Society in 1902, but the application was rejected: married women could not be fellows. She published definitive research on the electric arc and sand ripple formation. During WWI she invented the Ayrton fan — a hand-operated device that cleared poison gas from trenches by generating vortices — saving thousands of lives.",
      "benefactors": "William Edward Ayrton, her husband and professor, collaborated openly with her, insisted on joint publication credit, and publicly championed her nomination. Marie Curie and Hertha Ayrton were close friends — Curie brought her children to stay with Ayrton in England when fleeing press attention in France. Isabella Marks, her childhood friend, had earlier funded her education at Girton College, Cambridge.",
      "insight": "Organocatalysts use a single inexpensive natural amino acid (L-Proline) to forge chiral bonds.",
      "industry": "The stable electric arc Ayrton characterised is used in carbon arc welding (a $20 billion industry), theatrical and film lighting, and UV sterilisation for water and air treatment."
    },
    "atoms": [
      {
        "type": "OH",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "CF3",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "CHO",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "CH3",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "S",
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [
      "mirror",
      "filter_r",
      "mirror"
    ],
    "hintText": "L-Proline Enamine Aldol Adduct — CIP priority: OH(1) > CF3(2) > CHO(3) > CH3(4). Trace backwards through [mirror → filter_r → mirror]: launch (S) to reach receptor (S).",
    "invariantTag": "CHIRALITY",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Organocatalysts use a single inexpensive natural amino acid (L-Proline) to forge chiral bonds.",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 215
  },
  {
    "id": 69,
    "act": 7,
    "mode": "TETRA_3D",
    "title": "CBS Asymmetric Reduction",
    "subtitle": "E.J. Corey · Harvard, 1987",
    "compound": "(R)-1-Phenylethanol",
    "narrative": [
      "The Corey-Bakshi-Shibata catalyst shields one face of acetophenone so hydride attacks only the other.",
      "CIP: OH(1) > Ph(2) > CH₃(3) > H(4).",
      "HPLC (S) → SN2 → Redox Flip. Build (S) / +1 to deliver (R) / −1!"
    ],
    "codex": {
      "title": "Asymmetric Carbonyl Reduction — CBS Catalyst and Noyori",
      "text": "The Corey-Bakshi-Shibata (CBS) reduction (1987) and Noyori's asymmetric hydrogenation (1980s, Nobel 2001) create chiral alcohols from prochiral ketones with >95% ee. In Solomon's Organic Chemistry (Chapter 12), asymmetric synthesis is presented as the pinnacle of stereoselective chemistry — making one enantiomer without resolving a racemate. The CBS catalyst uses a chiral oxazaborolidine derived from L-proline; Noyori's catalyst uses BINAP-Ru. Both operate by blocking one prochiral face.",
      "benefactors": "Elias James Corey at Harvard developed the CBS reduction (Nobel 1990). Ryoji Noyori at Nagoya developed BINAP-Ru (Nobel 2001). Barry Sharpless developed asymmetric epoxidation (Nobel 2001). The three 2001 Nobel laureates in Chemistry were all chiral catalyst designers — the only time the Nobel recognised a single sub-field three ways simultaneously.",
      "insight": "Prochiral ketones yield pure (R) or (S) alcohols depending on which CBS catalyst enantiomer is chosen.",
      "industry": "Asymmetric reduction is used to manufacture: L-DOPA (Parkinson's), menthol (3000 t/year), diltiazem (heart drug), and (S)-naproxen. The asymmetric synthesis market is $21B annually."
    },
    "atoms": [
      {
        "type": "OH",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "Ph",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "CH3",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "R",
    "checkCharge": true,
    "lockCharge": -1,
    "inputCharge": 1,
    "pkaMode": 3,
    "gates": [
      "filter_l",
      "mirror",
      "charge"
    ],
    "hintText": "(R)-1-Phenylethanol — CIP priority: OH(1) > Ph(2) > CH3(3) > H(4). Trace backwards through [filter_l → mirror → charge]: launch (S) / charge +1 to reach receptor (R) / -1.",
    "invariantTag": "BOTH",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Prochiral ketones yield pure (R) or (S) alcohols depending on which CBS catalyst enantiomer is chosen.",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 450
  },
  {
    "id": 70,
    "act": 7,
    "mode": "TETRA_3D",
    "title": "The Ruthenium Clock",
    "subtitle": "Ryoji Noyori · Nagoya, 1980",
    "compound": "Ru(II)-BINAP Catalytic Core",
    "narrative": [
      "Nagoya, 1980. Noyori’s Ru²⁺-BINAP hydrogenates millions of molecules per catalyst atom.",
      "CIP: Ru²⁺(44) > SH(16) > Ph(6) > H(1).",
      "5-Gate Gauntlet: SN2 → Redox → HPLC (S) → SN2 → Redox!",
      "Trace backwards cleanly: launch (R) / −1 to survive the filter and finish (R) / −1!"
    ],
    "codex": {
      "title": "Ruthenium and Rhenium in Asymmetric Chemistry",
      "text": "Ruthenium(II) complexes are the workhorses of asymmetric hydrogenation (Noyori's Ru-BINAP, Nobel 2001). Rhenium was co-discovered by Ida Noddack — one of the scientists featured in Act I of this game. Rhenium and ruthenium are neighbours on the periodic table; both form chiral organometallic complexes used in asymmetric synthesis. The half-sandwich Ru(II) complexes discovered by Shvo and others are catalysts for transfer hydrogenation — converting prochiral ketones to chiral alcohols without hydrogen gas.",
      "benefactors": "Ryoji Noyori at Nagoya developed Ru-BINAP and Ru-BINAP-diamine catalysts over 20+ years. His student Takeshi Ohkuma discovered the critical diamine co-ligand effect. Hisao Nozaki and Ryoichi Noyori pioneered Japanese contributions to asymmetric synthesis. Ida Noddack (Act I, Level 2) co-discovered rhenium — the element below manganese that shares periodic-table neighbours with ruthenium.",
      "insight": "Two mirrors cancel chirality and two redox flips cancel charge — but the central HPLC (S) pins the start!",
      "industry": "Noyori's Ru-BINAP catalysts are used for industrial synthesis of antibiotics, antivirals, and perfumery compounds. The Takasago process produces >3000 tonnes of menthol per year using Rh-BINAP. Industrial asymmetric hydrogenation saves billions in resolution waste."
    },
    "atoms": [
      {
        "type": "Ru2",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "Ph",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "SH",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "R",
    "checkCharge": true,
    "lockCharge": -1,
    "inputCharge": 1,
    "pkaMode": 3,
    "gates": [
      "mirror",
      "charge",
      "filter_l",
      "mirror",
      "charge"
    ],
    "hintText": "Ru(II)-BINAP Catalytic Core — CIP priority: Ru2(1) > SH(2) > Ph(3) > H(4). Trace backwards through [mirror → charge → filter_l → mirror → charge]: launch (R) / charge -1 to reach receptor (R) / -1.",
    "invariantTag": "BOTH",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Two mirrors cancel chirality and two redox flips cancel charge — but the central HPLC (S) pins the start!",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 540
  },
  {
    "id": 71,
    "act": 7,
    "mode": "TETRA_3D",
    "title": "The Grand Synthesis",
    "subtitle": "All Scientists · All Centuries",
    "compound": "Noether’s 6-Gate Invariant Cascade",
    "narrative": [
      "SIX GATES: SN2 → Basic Buffer → HPLC (S) → NGP Retain → SN2 → Acidic Buffer!",
      "Pure Periodic Table Tetrahalide: I(53) > Br(35) > Cl(17) > F(9)!",
      "Every scientist in this archive worked against the mirror of their age.",
      "Trace back from (R) / 0: launch (R) / 0 (pH 7 neutral) and watch every law align!"
    ],
    "codex": {
      "title": "The Grand Synthesis — All Scientists",
      "text": "This level honours all the scientists whose work appears in this game: Pasteur, Noddack, Kelsey, Julian, Noether, Wu, Franklin, Hodgkin, Meitner, Djerassi, Kwolek, Payne-Gaposchkin, Ball, Blodgett, Kuroda, Wang Zhenyi, Stevens, Ayrton, Lonsdale, Menten, Tu Youyou, Wong-Staal, Bell Burnell, Prescod-Weinstein, Bargmann, Doudna, Rubin, Dayhoff, Karle, Elion, Almeida, Corey, Prusiner. And many more unnamed.",
      "benefactors": "Every scientist listed here had at least one person — a mentor, a spouse, a student, a funder, a journalist, a biographer, an institutional ally — who believed in them against the current. Science is never done alone. The invariant is not the molecule — it is the continuation of the work.",
      "insight": "Work backwards gate by gate — even a 6-gate chemical plant reduces to pure symmetry logic.",
      "industry": "The combined discoveries of the scientists in this game represent an estimated $2–3 trillion in annual global economic activity. This is what suppressed science costs the world."
    },
    "atoms": [
      {
        "type": "I",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "Cl",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "Br",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "F",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "R",
    "checkCharge": true,
    "lockCharge": 0,
    "inputCharge": 1,
    "pkaMode": 0,
    "gates": [
      "mirror",
      "ph_base",
      "filter_l",
      "ngp",
      "mirror",
      "ph_acid"
    ],
    "hintText": "Noether’s 6-Gate Invariant Cascade — CIP priority: I(1) > Br(2) > Cl(3) > F(4). Trace backwards through [mirror → ph_base → filter_l → ngp → mirror → ph_acid]: launch (R) / charge +0 to reach receptor (R) / +0.",
    "invariantTag": "BOTH",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Work backwards gate by gate — even a 6-gate chemical plant reduces to pure symmetry logic.",
    "urgency": false,
    "parMoves": 3,
    "opticalMagX10": 310
  },
  {
    "id": 72,
    "act": 7,
    "mode": "TETRA_3D",
    "title": "Noether's Final Invariant",
    "subtitle": "Emmy Noether · Eternal Symmetry",
    "compound": "L-(+)-Tartaric Acid & L-Alanine Convergence",
    "narrative": [
      "You have mastered 3D CIP, pH Buffers, Redox, Square-Planar Pt(II), E/Z Alkenes, Chairs, NGP, and Meso Polarimetry!",
      "One final physiological zwitterion (pH 7, charge 0) in pure (S) configuration.",
      "Lock it in — and enter Level 73: Endless Racemic Resolution!"
    ],
    "codex": {
      "title": "Racemisation and the Road to Endless Mode",
      "text": "Racemisation is the conversion of an enantiopure compound into a 50:50 mixture of both enantiomers. In the body, racemisation of L-amino acids in proteins is used as a forensic clock — the degree of racemisation in tooth enamel and eye lens proteins measures age with remarkable precision. Endless Mode draws from a catalogue of real chiral compounds that have shaped human history.",
      "benefactors": "Every player who has reached this level is, in a small way, a scientist. You have learned the language of molecular handedness. You have met the people who built this knowledge against every possible resistance. The Endless Mode you are about to enter is their legacy.",
      "insight": "Symmetry is the deepest language of chemistry and physics alike. Now — into Endless Mode!",
      "industry": "Amino acid racemisation dating has been used in forensic investigation of mass graves, archaeological site dating, and fossil protein stability studies — 170 years of Pasteur's chirality discovery, still opening new doors."
    },
    "atoms": [
      {
        "type": "OH",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "NH2",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "COOH",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": "S",
    "checkCharge": true,
    "lockCharge": 0,
    "inputCharge": 1,
    "pkaMode": 0,
    "gates": [
      "ngp",
      "polarimeter"
    ],
    "hintText": "L-(+)-Tartaric Acid & L-Alanine Convergence — CIP priority: OH(1) > NH2(2) > COOH(3) > H(4). Trace backwards through [ngp → polarimeter]: launch (S) / charge +0 to reach receptor (S) / +0.",
    "invariantTag": "BOTH",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Symmetry is the deepest language of chemistry and physics alike. Now — into Endless Mode!",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 180
  },
  {
    "id": 73,
    "act": 8,
    "mode": "ENDLESS",
    "title": "Endless Racemic Resolution",
    "subtitle": "256 Textbook Stereoisomers · Real Streak Multiplier",
    "compound": "Racemic Stream",
    "narrative": [
      "Pasteur sorted crystals by hand. You resolve stereoisomers by mind.",
      "Every round draws from 256 verified textbook stereoisomers — scaling into pH, HPLC, SN2, Alkene (E)/(Z) & Square-Planar rounds!",
      "Real WASM scoring: +100 × Streak + Speed Bonus + No-Hint Bonus + Gate Bonus!"
    ],
    "codex": {
      "title": "Endless Racemic Resolution Archive",
      "text": "256 harmless everyday stereoisomers across amino acids, carbohydrates, terpenes, flavors, vitamins, organic acids, and coordination complexes.",
      "benefactors": "Built in tribute to every chemist featured across Acts I–VII.",
      "insight": "INVARIANT: Sustained mastery multiplies every solve (100 × Streak + bonuses).",
      "industry": "Chiral separation and asymmetric catalysis together represent >$250B/year worldwide."
    },
    "atoms": [
      {
        "type": "OH",
        "x": 0.0,
        "y": -0.92,
        "z": 0.26
      },
      {
        "type": "COOH",
        "x": 0.84,
        "y": 0.48,
        "z": 0.34
      },
      {
        "type": "NH2",
        "x": -0.84,
        "y": 0.48,
        "z": 0.16
      },
      {
        "type": "H",
        "x": 0.0,
        "y": -0.06,
        "z": -0.96
      }
    ],
    "lockChirality": null,
    "checkCharge": false,
    "lockCharge": 0,
    "inputCharge": 0,
    "pkaMode": null,
    "gates": [],
    "hintText": "Match the target receptor stereochemistry (and pH/Redox if active) through any beamline gates.",
    "invariantTag": "ENDLESS",
    "allowedMoves": [
      "rotate",
      "swap",
      "mirror"
    ],
    "teachingMoment": "Keep your streak alive for massive multipliers!",
    "urgency": false,
    "parMoves": 2,
    "opticalMagX10": 200,
    "endless": true
  }
];
