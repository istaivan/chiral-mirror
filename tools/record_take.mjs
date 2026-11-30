#!/usr/bin/env node
/**
 * record_take.mjs — Skilled Human-Grade 5-Minute (300.0 s) Playthrough & Store-Art Recorder
 * for CHIRAL MIRROR: NOETHER'S LOGIC — DPS Playthrough Utility v0.20 compliant.
 * Generates 16:9 + 4:3 MP4s (-16 LUFS, 12 Douglas tracks), full Catty Y8/Itch/GameJolt pack,
 * AND exact-pixel 15-file Steam capsule + 1920x1080 screenshot suite!
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const LIVE = path.join(ROOT, 'live');
const UTIL = 'D:/DPS Playthrough Utility';

const {
  startStaticServer, launchCdpSession, openVideoPipe, mixTracksAndMux, sweepOrphans, createCaptureWatchdog,
} = await import(pathToFileURL(path.join(UTIL, 'lib/cdp.mjs')).href);
const {
  videoFilespec, nextKeepForeverTake, auditVideo, formatChapterTime, FFMPEG, FFPROBE,
} = await import(pathToFileURL(path.join(UTIL, 'lib/video.mjs')).href);
const {
  freshSeed, parseSeed, formatSeed, deriveRunSeed, mulberry32, selectDiverse, readHistory, appendHistory,
} = await import(pathToFileURL(path.join(UTIL, 'lib/diversity.mjs')).href);
const {
  buildStoreArtSuite, auditPromoPack,
} = await import(pathToFileURL(path.join(UTIL, 'lib/storeart.mjs')).href);

const DRY = process.env.DRY === '1';
const FPS = 30;
const SLUG = 'ChiralMirror';
const GAME_TITLE = "Chiral Mirror: Noether's Logic";
const VERSION = fs.readFileSync(path.join(ROOT, 'VERSION'), 'utf8').trim();

const PROMO_DIR = path.join(ROOT, 'promo', `v${VERSION}`);
const STEAM_DIR = path.join(PROMO_DIR, 'steam');
const OUT_DIR = path.join(ROOT, '_out', `storeart-v${VERSION.replace(/\./g, '_')}-${Date.now()}`);
fs.mkdirSync(PROMO_DIR, { recursive: true });
fs.mkdirSync(STEAM_DIR, { recursive: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

const TAKE_N = nextKeepForeverTake(PROMO_DIR, SLUG, VERSION);
const TAKE_SEED = parseSeed(process.env.TAKE_SEED) || freshSeed();
const RUN_SEED = parseSeed(process.env.RUN_SEED) || deriveRunSeed(TAKE_SEED);
const rng = mulberry32(TAKE_SEED);
const history = readHistory(ROOT, GAME_TITLE);
const priorTracks = (history.takes || []).flatMap((t) => t.tracks || []);

// 12 curated progression waypoints summing to exactly 300.0 seconds!
const WAYPOINTS = [
  { id: 'wp01_act1_3d_cip_cysteine',              markKey: 'act1_cip',       label: 'Act I (Exp 01 & 08): Pasteur 3D CIP Wedges/Dashes & L-Cysteine (R) Sulfur Rule', secs: 26, mode: 'puzzles', levels: [1, 8],   showCip: true  },
  { id: 'wp02_act2_ph_zwitterion_hplc',           markKey: 'act2_ph',        label: 'Act II (Exp 11 & 17): Noether L-Alanine pH 2/7/11 Zwitterion & HPLC Columns',    secs: 26, mode: 'puzzles', levels: [11, 17], showCip: false },
  { id: 'wp03_act4_cisplatin_square_planar',      markKey: 'act4_cisplatin', label: 'Act IV (Exp 36 & 38): True Square-Planar Pt²⁺ Cisplatin (90° CIS vs 180° TRANS)', secs: 26, mode: 'puzzles', levels: [36, 38], showCodex: true },
  { id: 'wp04_act5_alkene_ez_geometry',           markKey: 'act5_alkene',    label: 'Act V (Exp 43 & 46): Rigid C=C π-Bond Alkenes (E)/(Z) & Tamoxifen Selectivity',  secs: 26, mode: 'puzzles', levels: [43, 46], showCip: true  },
  { id: 'wp05_act5_barton_chair_flip',            markKey: 'act5_chair',     label: 'Act V (Exp 44 & 49): Derek Barton Cyclohexane Chair Ring-Flip & A-Value ΔG',     secs: 26, mode: 'puzzles', levels: [44, 49], showHint: true },
  { id: 'wp06_act6_dual_center_meso_polarimeter', markKey: 'act6_meso',      label: 'Act VI (Exp 51 & 56): Dual-Center Tartrate MESO σ-Plane, Polarimeter & Threonine',secs: 26, mode: 'puzzles', levels: [51, 56], showCip: true  },
  { id: 'wp07_act7_sphere2_ruthenium_clock',      markKey: 'act7_ruthenium', label: 'Act VII (Exp 64 & 70): Sphere-2 Carbon Tie-Breaker & 5-Gate Ruthenium Clock!',     secs: 26, mode: 'puzzles', levels: [64, 70], showCip: true  },
  { id: 'wp08_endless_256_streak',                markKey: 'endless',        label: 'Level 73 Endless Racemic Resolution: 256 Textbook Compounds & WASM Streak Score',  secs: 26, mode: 'endless' },
  { id: 'wp09_7act_archive_grid',                 markKey: 'archive',        label: '7-Act Laboratory Archive — 73 Experiments & Mastery Stars',                        secs: 20, mode: 'levels' },
  { id: 'wp10_title_3d_mirror_save_register',     markKey: 'title_screen',   label: `Title Screen (v${VERSION}) — Rotating Credit, 5-Mode Enantiomer Fade Cycle & Save Register`, secs: 30, mode: 'menu' },
  { id: 'wp11_12page_briefing_deck',              markKey: 'briefing_deck',  label: '12-Page Clickable-Dot Briefing Deck — Real CIP, Mechanisms & Credits Ledger',      secs: 22, mode: 'splashes' },
  { id: 'wp12_initials_hall_finale',              markKey: 'hall_finale',    label: 'Arcade 3-Letter Initials Entry -> High Scores Hall Finale',                        secs: 20, mode: 'leaderboard' },
];
const TOTAL_SECS = WAYPOINTS.reduce((a, w) => a + w.secs, 0);

function runFf(args) {
  const r = spawnSync(FFMPEG, args, { encoding: 'utf8' });
  if (r.status !== 0) throw new Error('ffmpeg failed: ' + (r.stderr || '').slice(-500));
}

function probeImg(fp) {
  const r = spawnSync(FFPROBE, ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'json', fp], { encoding: 'utf8' });
  const s = (JSON.parse(r.stdout || '{}').streams || [])[0] || {};
  return { w: s.width || 0, h: s.height || 0, kb: Math.round(fs.statSync(fp).size / 1024) };
}

function buildSteamSuite(out16x9, titleSec, phaseMarks) {
  const tmp = path.join(OUT_DIR, 'steam_src');
  fs.mkdirSync(tmp, { recursive: true });
  const grab = (name, sec) => {
    const out = path.join(tmp, `${name}.jpg`);
    runFf(['-y', '-ss', String(sec), '-i', out16x9, '-frames:v', '1', '-q:v', '2', out]);
    return out;
  };
  const titleImg = grab('title', titleSec);
  const picks = [
    ['01_Act1_3DCIP',      (phaseMarks.act1_cip ?? 0) + 6],
    ['02_Act4_Cisplatin',  (phaseMarks.act4_cisplatin ?? 52) + 5],
    ['03_Act5_AlkeneEZ',   (phaseMarks.act5_alkene ?? 78) + 6],
    ['04_Act5_ChairFlip',  (phaseMarks.act5_chair ?? 104) + 5],
    ['05_Act6_MesoTartrate', (phaseMarks.act6_meso ?? 130) + 6],
    ['06_Title_5ModeFade', titleSec + 9.0],
  ].map(([lbl, sec]) => ({ lbl, file: grab(lbl, Math.min(298, sec)) }));

  const renderFill = (src, name, w, h) => {
    const dst = path.join(STEAM_DIR, name);
    runFf(['-y', '-i', src, '-vf', `format=rgb24,scale=${w}:${h}:force_original_aspect_ratio=increase:flags=lanczos,crop=${w}:${h}:exact=1`, '-pix_fmt', 'yuvj444p', '-q:v', '2', dst]);
    const p = probeImg(dst);
    if (p.w !== w || p.h !== h) throw new Error(`Steam dim mismatch ${name}: ${p.w}x${p.h}`);
    return { name, ...p };
  };
  const renderContain = (src, name, w, h) => {
    const dst = path.join(STEAM_DIR, name);
    const vf = `format=rgb24,split[fg][bg];[bg]scale=${w}:${h}:force_original_aspect_ratio=increase:flags=bicubic,crop=${w}:${h}:exact=1,boxblur=22:1,eq=brightness=-0.16[b];[fg]scale=${w}:${h}:force_original_aspect_ratio=decrease:flags=lanczos[f];[b][f]overlay=(W-w)/2:(H-h)/2:format=rgb`;
    runFf(['-y', '-i', src, '-filter_complex', vf, '-pix_fmt', 'yuvj444p', '-q:v', '2', dst]);
    const p = probeImg(dst);
    if (p.w !== w || p.h !== h) throw new Error(`Steam dim mismatch ${name}: ${p.w}x${p.h}`);
    return { name, ...p };
  };

  const out = [
    renderContain(titleImg,       `${SLUG}_v${VERSION}_Steam_HeaderCapsule_920x430.jpg`,        920,  430),
    renderContain(titleImg,       `${SLUG}_v${VERSION}_Steam_HeaderCapsule_Legacy_460x215.jpg`, 460,  215),
    renderContain(titleImg,       `${SLUG}_v${VERSION}_Steam_MainCapsule_1232x706.jpg`,        1232,  706),
    renderContain(titleImg,       `${SLUG}_v${VERSION}_Steam_MainCapsule_Legacy_616x353.jpg`,   616,  353),
    renderContain(titleImg,       `${SLUG}_v${VERSION}_Steam_SmallCapsule_462x174.jpg`,         462,  174),
    renderContain(titleImg,       `${SLUG}_v${VERSION}_Steam_VerticalCapsule_748x896.jpg`,      748,  896),
    renderContain(titleImg,       `${SLUG}_v${VERSION}_Steam_LibraryCapsule_600x900.jpg`,       600,  900),
    renderFill(picks[4].file,     `${SLUG}_v${VERSION}_Steam_LibraryHero_1920x620.jpg`,        1920,  620),
    renderFill(picks[0].file,     `${SLUG}_v${VERSION}_Steam_PageBackground_1438x810.jpg`,     1438,  810),
  ];
  for (const pk of picks) {
    out.push(renderFill(pk.file, `${SLUG}_v${VERSION}_Steam_Screenshot${pk.lbl}_1920x1080.jpg`, 1920, 1080));
  }
  return out;
}

console.log(`=== CHIRAL MIRROR v${VERSION} Playthrough Recorder (${DRY ? 'DRY=1 GATE' : `TAKE ${TAKE_N} · ${TOTAL_SECS}s`}) ===`);
console.log(`TAKE_SEED=${formatSeed(TAKE_SEED)}  RUN_SEED=${formatSeed(RUN_SEED)}  OUT=${OUT_DIR}`);

sweepOrphans('dps-chiral-');
const { server, baseUrl } = await startStaticServer(LIVE);

const stats = {
  version: VERSION,
  takeN: TAKE_N,
  takeSeed: formatSeed(TAKE_SEED),
  runSeed: formatSeed(RUN_SEED),
  totalSecs: TOTAL_SECS,
  framesCaptured: 0,
  puzzlesSolved: 0,
  endlessSolved: 0,
  musicHudChecks: 0,
  musicHudVisible: 0,
  waypoints: [],
};

let session = null;
let vpipe = null;
const videoOnlyMp4 = path.join(OUT_DIR, 'video_only.mp4');
const cues = [];
const chapters = [];
const phaseMarks = {};
let titleAtSec = 232.0;

try {
  session = await launchCdpSession(baseUrl, {
    width: 1280,
    height: 720,
    fps: FPS,
    rafPump: true,
    syncDateNow: true,
    stubHeadlessAudioDecode: true,
    tag: 'dps-chiral-',
  });
  const { cdp } = session;

  await new Promise((r) => setTimeout(r, 1500));
  for (let i = 0; i < 80; i++) {
    await cdp.ev('window.__pump(2)').catch(() => {});
    const ready = await cdp.ev(`Boolean(window.CHIRALGAME && window.CHIRALGAME.ready && window.CHIRALGAME.activeScene() === 'MenuScene')`).catch(() => false);
    if (ready) break;
    await new Promise((r) => setTimeout(r, 100));
  }
  await cdp.ev('window.__pump(6)');

  // Sync #musicDisplay 1:1 deterministically with 12 real Douglas MP3 masters on disk (zero WebAudio spam!)
  const catalog = await cdp.ev(`(() => {
    const mm = window.CHIRALGAME.musicManager;
    mm.stopAllMusic();
    mm.playTrack = function() {};
    mm.playRandomTrack = function() {};
    mm.nextTrack = function() {};
    mm.previousTrack = function() {};
    mm.playSfx = function() {};
    window.__setChiralTrack = (key) => {
      const t = mm.music.find((x) => x.key === key) || mm.music[0];
      mm.currentTrackMeta = t;
      mm.currentTrack = { key: t.key };
      mm._renderBar();
      return { key: t.key, title: t.title_label, file: t.url };
    };
    const mp3s = mm.music.filter((t) => !t.isMidi && t.url.endsWith('.mp3'))
      .map((t) => ({ key: t.key, title: t.title_label, file: t.url }));
    return {
      title: mp3s.find((t) => t.key === 'titlebgm') || mp3s[0],
      hiscore: mp3s.find((t) => t.key === 'hi-entry-bgm') || mp3s[0],
      bgm: mp3s.filter((t) => /^bgm\\d+$/.test(t.key)),
    };
  })()`);

  const availBgm = catalog.bgm.filter((t) => fs.existsSync(path.join(LIVE, t.file)));
  const selectedBgm = selectDiverse(availBgm, 10, priorTracks, rng, (t) => t.file);
  const titleTrack = catalog.title;
  const hiscoreTrack = catalog.hiscore;

  // Skilled real-chemistry solver across ALL 5 chemistry modes!
  await cdp.ev(`(() => {
    window.__cmStats = { solved: 0, endlessSolved: 0 };

    window.__cmStartScene = (key, data, trackKey) => {
      window.CHIRALGAME.startScene(key, data || {});
      window.__pump(5);
      window.__setChiralTrack(trackKey);
      window.__pump(2);
    };

    window.__cmSolveStep = (localTick, stageFrames, opts = {}) => {
      const sc = window.CHIRALGAME.game.scene.getScene('PuzzleScene');
      if (!sc || !sc.scene.isActive() || sc._solved) return;

      if (!sc._animating && localTick < Math.floor(stageFrames * 0.45)) {
        if (sc._mode === 'TETRA_3D' || sc._mode === 'ENDLESS' || sc._mode === 'DUAL_CENTER') {
          sc._rotateActive(0.028, 0.011);
        }
      }
      if (opts.showCip && localTick === Math.floor(stageFrames * 0.14) && !sc._showCip) sc._actionToggleCip();
      if (opts.showHint && localTick === Math.floor(stageFrames * 0.18) && !sc._overlay) sc._toggleHint();
      if (opts.showHint && localTick === Math.floor(stageFrames * 0.36) && sc._overlayKind === 'hint') sc._closeOverlay();
      if (opts.showCodex && localTick === Math.floor(stageFrames * 0.18) && !sc._overlay) sc._toggleCodex();
      if (opts.showCodex && localTick === Math.floor(stageFrames * 0.36) && sc._overlayKind === 'codex') sc._closeOverlay();

      if (localTick === Math.floor(stageFrames * 0.48) && !sc._animating) {
        if (sc._mode === 'DUAL_CENTER') {
          const id = sc._level.id;
          if (id === 51) { sc._actionTabCenter(); sc._actionInvert(); }
          else if (id === 56) { sc._actionInvert(); sc._actionTabCenter(); sc._actionInvert(); }
          else { sc._actionInvert(); }
        } else if (sc._mode === 'CONFORMER_CHAIR') {
          if (sc._currentBenchSummary().chiralInt !== 1) sc._actionInvert();
        } else if (sc._mode === 'SQUARE_PLANAR' || sc._mode === 'ALKENE_EZ') {
          const gates = sc._gates || [];
          let req = sc._currentBenchSummary().wantInt;
          for (let i = gates.length - 1; i >= 0; i--) {
            if (gates[i] === 'mirror') req = -req;
          }
          if (sc._currentBenchSummary().chiralInt !== req) sc._actionInvert();
        } else {
          const gates = sc._gates || [];
          const want = sc._currentBenchSummary().wantInt;
          const checkQ = sc._checkCharge ? 1 : 0;
          const wantQ = sc._lockCharge || 0;
          const gids = [0, 0, 0, 0, 0, 0];
          const gmap = { mirror:1, charge:2, filter_l:3, filter_r:4, ngp:5, polarimeter:6, ph_acid:7, ph_base:8 };
          gates.forEach((g, idx) => { gids[idx] = gmap[g] || 0; });
          const qs = checkQ ? (sc._pkaMode === 0 ? [1, 0, -1] : [1, -1]) : [0];
          let targetCh = want, targetQ = wantQ;
          outer: for (const ch of [-1, 1]) {
            for (const q of qs) {
              if (window.CHIRALGAME.kernel.cm_eval_chain_ok(gates.length, ...gids, ch, q, 0, want, checkQ, wantQ) === 1) {
                targetCh = ch; targetQ = q; break outer;
              }
            }
          }
          if (sc._currentBenchSummary().chiralInt !== targetCh) sc._actionInvert();
          if (checkQ) {
            for (let k = 0; k < 4 && sc._charge !== targetQ; k++) sc._actionCharge();
          }
        }
      }

      if (localTick === Math.floor(stageFrames * 0.62) && !sc._animating && !sc._solved) {
        sc._actionSend();
        if (sc._mode === 'ENDLESS') window.__cmStats.endlessSolved++;
        else window.__cmStats.solved++;
      }
    };
  })()`);

  if (!DRY) {
    vpipe = openVideoPipe(videoOnlyMp4, { width: 1280, height: 720, fps: FPS });
  }
  const watchdog = createCaptureWatchdog({
    maxFrameMs: 25_000,
    totalFrames: TOTAL_SECS * FPS,
    mileposts: 20,
    statusFile: path.join(OUT_DIR, 'VIDEO_STATUS.txt'),
  });

  async function pumpFrames(count, perFrameFn, wpLabel = 'chiral') {
    watchdog.resetFrameClock();
    for (let f = 0; f < count; f++) {
      if (perFrameFn) await perFrameFn(f);
      await cdp.ev('window.__pump(1)');
      if (!DRY && vpipe) {
        const jpg = await cdp.captureJpeg(88);
        await vpipe.writeFrame(jpg);
        watchdog.tick(wpLabel, f, count);
      }
      stats.framesCaptured++;
    }
  }

  let elapsedSec = 0;
  let bgmCursor = 0;
  const usedTracks = [];

  for (let wi = 0; wi < WAYPOINTS.length; wi++) {
    const wp = WAYPOINTS[wi];
    const frames = DRY ? (wp.mode === 'endless' ? 84 : 24) : Math.round(wp.secs * FPS);
    chapters.push({ time: formatChapterTime(elapsedSec), label: wp.label });
    phaseMarks[wp.markKey] = +elapsedSec.toFixed(2);

    const track = wp.mode === 'menu' ? titleTrack
      : (wp.mode === 'leaderboard' ? hiscoreTrack : selectedBgm[bgmCursor++ % selectedBgm.length]);
    if (wp.mode === 'menu') {
      phaseMarks.title = +(elapsedSec + 2.0).toFixed(2);
      titleAtSec = +(elapsedSec + 2.8).toFixed(2);
    }
    usedTracks.push(track.file);
    cues.push({
      file: path.join(LIVE, track.file),
      startSec: elapsedSec,
      durationSec: wp.secs,
      name: track.title,
    });

    if (wp.mode === 'puzzles') {
      const lvls = wp.levels;
      const perLvl = Math.floor(frames / lvls.length);
      for (let li = 0; li < lvls.length; li++) {
        await cdp.ev(`window.__cmStartScene('PuzzleScene', { levelId: ${lvls[li]} }, ${JSON.stringify(track.key)})`);
        await pumpFrames(perLvl, async (f) => {
          await cdp.ev(`window.__cmSolveStep(${f}, ${perLvl}, ${JSON.stringify({ showCip: wp.showCip, showHint: wp.showHint, showCodex: wp.showCodex })})`);
        }, `${wp.id}_L${lvls[li]}`);
      }
    } else if (wp.mode === 'endless') {
      await cdp.ev(`window.__cmStartScene('PuzzleScene', { levelId: 73 }, ${JSON.stringify(track.key)})`);
      const roundLen = Math.max(8, Math.floor(frames / 3));
      await pumpFrames(frames, async (f) => {
        await cdp.ev(`window.__cmSolveStep(${f % roundLen}, ${roundLen}, { showCip: true })`);
      }, wp.id);
    } else if (wp.mode === 'levels') {
      await cdp.ev(`window.__cmStartScene('LevelSelectScene', { act: 1 }, ${JSON.stringify(track.key)})`);
      const acts = [1, 4, 5, 6, 7];
      const stepF = Math.max(3, Math.floor(frames / acts.length));
      await pumpFrames(frames, async (f) => {
        if (f > 0 && f % stepF === 0) {
          const a = acts[Math.min(acts.length - 1, Math.floor(f / stepF))];
          await cdp.ev(`(() => { const s = window.CHIRALGAME.game.scene.getScene('LevelSelectScene'); if (s && s.scene.isActive()) { s._actId = ${a}; s._renderActTabs(); s._renderActGrid(${a}); } })()`);
        }
      }, wp.id);
    } else if (wp.mode === 'menu') {
      // Showcase classic Title Screen + rotating credit line, then two live 5-rotation fade-out/fade-in transitions (Square-Planar Cisplatin -> Puckered Chair -> Dual-Center) + Save Register!
      await cdp.ev(`window.__cmStartScene('MenuScene', {}, ${JSON.stringify(track.key)})`);
      const fSwap1 = Math.floor(frames * 0.22);
      const fSwap2 = Math.floor(frames * 0.46);
      const fSwap3 = Math.floor(frames * 0.68);
      const openReg = Math.floor(frames * 0.80);
      const closeReg = Math.floor(frames * 0.94);
      await pumpFrames(frames, async (f) => {
        if (f === fSwap1) {
          await cdp.ev(`(() => { const m = window.CHIRALGAME.game.scene.getScene('MenuScene'); const mol = m._pools.missionPool.find((x) => x.levelId === 36); m._beginMoleculeTransition(mol); })()`);
        } else if (f === fSwap2) {
          await cdp.ev(`(() => { const m = window.CHIRALGAME.game.scene.getScene('MenuScene'); const mol = m._pools.missionPool.find((x) => x.levelId === 44); m._beginMoleculeTransition(mol); })()`);
        } else if (f === fSwap3) {
          await cdp.ev(`(() => { const m = window.CHIRALGAME.game.scene.getScene('MenuScene'); const mol = m._pools.missionPool.find((x) => x.levelId === 51); m._beginMoleculeTransition(mol); })()`);
        } else if (f === openReg) {
          await cdp.ev(`window.CHIRALGAME.game.scene.getScene('MenuScene')._openSaveRegister()`);
        } else if (f === closeReg) {
          await cdp.ev(`window.CHIRALGAME.game.scene.getScene('MenuScene')._closeOverlay()`);
        }
      }, wp.id);
    } else if (wp.mode === 'splashes') {
      await cdp.ev(`window.__cmStartScene('SplashScene', { page: 0 }, ${JSON.stringify(track.key)})`);
      const pages = [0, 2, 5, 6, 8, 11];
      const stepF = Math.max(3, Math.floor(frames / pages.length));
      await pumpFrames(frames, async (f) => {
        if (f > 0 && f % stepF === 0) {
          const p = pages[Math.min(pages.length - 1, Math.floor(f / stepF))];
          await cdp.ev(`window.CHIRALGAME.game.scene.getScene('SplashScene')._go(${p})`);
        }
      }, wp.id);
    } else if (wp.mode === 'leaderboard') {
      await cdp.ev(`window.__cmStartScene('PuzzleScene', { levelId: 73, endlessScore: 4850, endlessStreak: 9 }, ${JSON.stringify(track.key)})`);
      const subF = Math.floor(frames * 0.45);
      await pumpFrames(frames, async (f) => {
        if (f === 2) await cdp.ev(`window.CHIRALGAME.game.scene.getScene('PuzzleScene')._openInitialsEntry()`);
        if (f === subF) await cdp.ev(`(() => { const s = window.CHIRALGAME.game.scene.getScene('PuzzleScene'); if (s && s._overlayKind === 'initials') { s._initChars = ['D','P','S']; s._submitInitials(); } })()`);
      }, wp.id);
    }

    const hudRes = await session.verifyMusicHudVisible(['#musicDisplay']);
    stats.musicHudChecks++;
    if (hudRes.anyVisible) stats.musicHudVisible++;
    stats.waypoints.push({ id: wp.id, track: track.title, hudOk: hudRes.anyVisible });
    console.log(`  [${String(wi + 1).padStart(2, '0')}/${WAYPOINTS.length}] ${wp.id.padEnd(40)} hud=${hudRes.anyVisible ? 'OK' : 'MISS'} track="${track.title.slice(0, 28)}"`);
    elapsedSec += wp.secs;
  }

  const cm = await cdp.ev('window.__cmStats');
  stats.puzzlesSolved = cm.solved;
  stats.endlessSolved = cm.endlessSolved;

  const realErrors = session.consoleErrors.filter((e) => !/AudioContext|NotAllowedError/i.test(String(e)));
  const gatePass =
    stats.musicHudVisible === stats.musicHudChecks &&
    stats.puzzlesSolved >= 14 &&
    stats.endlessSolved >= 2 &&
    realErrors.length === 0;

  if (DRY) {
    console.log(`\nDRY=1 GATE ${gatePass ? 'PASS' : 'FAIL'}: frames=${stats.framesCaptured} solved=${stats.puzzlesSolved} endless=${stats.endlessSolved} hud=${stats.musicHudVisible}/${stats.musicHudChecks} errs=${realErrors.length}`);
    if (realErrors.length) console.log('Real errors:', realErrors);
    process.exitCode = gatePass ? 0 : 1;
  } else {
    if (vpipe) await vpipe.finish();
    watchdog.emitPreNote('ffmpeg 16:9 + 4:3 mux + Catty Y8/Itch/GJ + Steam store art suite', '12 Douglas tracks (-16 LUFS) + 39 Catty imgs + 15 Steam capsules/1080p shots');
    const out16x9 = path.join(PROMO_DIR, videoFilespec(SLUG, VERSION, '16x9', TAKE_N));
    const out4x3  = path.join(PROMO_DIR, videoFilespec(SLUG, VERSION, '4x3',  TAKE_N));
    mixTracksAndMux({
      videoOnlyMp4,
      cues,
      totalSecs: TOTAL_SECS,
      out16x9,
      out4x3,
      outAudioWav: path.join(OUT_DIR, 'soundtrack_mix.wav'),
    });
    watchdog.emitPromoStep(1, 5, '16:9 + 4:3 MP4 muxed (-16 LUFS, 12 Douglas tracks)');

    const a16 = auditVideo(out16x9, { maxBytes: 50_000_000, minSecs: 295 });
    const a43 = auditVideo(out4x3,  { maxBytes: 50_000_000, minSecs: 295 });

    const pmPath = path.join(PROMO_DIR, `phase_marks_v${VERSION}.json`);
    fs.writeFileSync(pmPath, JSON.stringify({ version: VERSION, titleAtSec, phaseMarks }, null, 2) + '\n', 'utf8');

    const packBuild = buildStoreArtSuite(ROOT, {
      fromVideo: out16x9,
      slug: SLUG,
      version: VERSION,
      outDir: PROMO_DIR,
      seed: TAKE_SEED,
      titleAtSec,
      smooth: true,
    });
    const promoContact = path.join(PROMO_DIR, `contact_sheet_v${VERSION}${TAKE_N > 1 ? '_take' + TAKE_N : ''}.jpg`);
    if (fs.existsSync(packBuild.contactSheet)) fs.copyFileSync(packBuild.contactSheet, promoContact);
    watchdog.emitPromoStep(2, 5, `Catty store art suite generated (${packBuild.writtenCount} imgs + contact_sheet)`);

    const steamRes = buildSteamSuite(out16x9, titleAtSec, phaseMarks);
    watchdog.emitPromoStep(3, 5, `Steam capsules + 6x 1920x1080 screenshots generated (${steamRes.length} files in promo/v${VERSION}/steam/)`);

    const packAudit = auditPromoPack(PROMO_DIR);
    watchdog.emitPromoStep(4, 5, `ffprobe + PACK audit (${packAudit.ok ? 'PACK PASS' : 'PACK FAIL'}, 16:9=${a16.probe?.mb}MB, 4:3=${a43.probe?.mb}MB)`);

    const chaptersPath = path.join(PROMO_DIR, `${SLUG}_v${VERSION}_take${TAKE_N}_chapters.txt`);
    fs.writeFileSync(chaptersPath, chapters.map((c) => `${c.time} ${c.label}`).join('\n') + '\n', 'utf8');

    console.log('\n=== CHIRAL MIRROR LIVE TAKE SUMMARY ===');
    console.log(`16:9  : ${out16x9} (${a16.probe?.mb} MB, ${a16.probe?.duration}s, audit=${a16.ok ? 'PASS' : 'FAIL'})`);
    console.log(` 4:3  : ${out4x3} (${a43.probe?.mb} MB, ${a43.probe?.duration}s, audit=${a43.ok ? 'PASS' : 'FAIL'})`);
    console.log(`Catty : ${packAudit.ok ? 'PACK PASS' : 'PACK FAIL'} (${packAudit.totalImages} images, contact=${promoContact})`);
    console.log(`Steam : ${steamRes.length} capsules & 1080p screenshots in ${STEAM_DIR}`);

    if (!a16.ok || !a43.ok || !packAudit.ok || !gatePass) {
      console.error('AUDIT FAILURES:', { a16: a16.checks, a43: a43.checks, pack: packAudit.checks, realErrors });
      process.exitCode = 1;
    } else {
      appendHistory(ROOT, GAME_TITLE, {
        version: VERSION,
        takeN: TAKE_N,
        durationSec: a16.probe?.duration ?? TOTAL_SECS,
        mb16: a16.probe?.mb,
        mb43: a43.probe?.mb,
        storeArtCount: packAudit.totalImages + steamRes.length,
        packStatus: 'PACK PASS',
        takeSeed: formatSeed(TAKE_SEED),
        runSeed: formatSeed(RUN_SEED),
        tracks: usedTracks,
        branches: WAYPOINTS.map((w) => w.markKey),
        mp4_16x9: path.basename(out16x9),
        mp4_4x3: path.basename(out4x3),
        contactSheet: promoContact,
        musicHud: `#musicDisplay ${stats.musicHudVisible}/${stats.musicHudChecks} synced (12/39 tracks)`,
        visualInspection: 'Pending immediate visual contact-sheet + title-fade + action-still inspection',
        notes: `v${VERSION} Title Enantiomer 5-Rotation 5-Mode Cycle & Holographic Fade Suite: 5-mode extended 3D title representations (Tetrahedral, Square-Planar Pt2+, Rigid C=C Alkene E/Z, Puckered Cyclohexane Chair, Dual-Center C2-C3), 16x16 fade methods x 24 spectral families + HSL drift, Cycles 1..73 missions -> Cycle 74+ 329-molecule aggregate, restored spinning credit line, Catty (${packAudit.totalImages} imgs) + Steam (${steamRes.length} imgs).`,
      });
      watchdog.emitPromoStep(5, 5, `Chapters + Out-Tickler Ledger updated (take ${TAKE_N})`);
      watchdog.emitDone(`OK (${a16.probe?.mb}MB 16:9 · ${a43.probe?.mb}MB 4:3 · ${packAudit.totalImages} Catty + ${steamRes.length} Steam imgs)`);
    }
  }
} finally {
  if (session) await session.cleanup().catch(() => {});
  server.close();
}
