#!/usr/bin/env node
// tools/ui_chiral_harness.mjs — Hardware-WebGL Chrome CDP end-to-end verification for Chiral Mirror v3.00
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const LIVE = path.join(ROOT, 'live');

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.wasm': 'application/wasm',
  '.webp': 'image/webp', '.png': 'image/png', '.ogg': 'audio/ogg',
  '.opus': 'audio/ogg', '.mp3': 'audio/mpeg', '.mid': 'audio/midi',
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const clean = decodeURIComponent((req.url || '/').split('?')[0]);
      const rel = clean === '/' ? 'index.html' : clean.replace(/^\/+/, '');
      const full = path.join(LIVE, rel);
      if (!full.startsWith(LIVE) || !fs.existsSync(full) || fs.statSync(full).isDirectory()) {
        res.writeHead(404); res.end('not found'); return;
      }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(full).toLowerCase()] || 'application/octet-stream' });
      fs.createReadStream(full).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => resolve({ server, url: `http://127.0.0.1:${server.address().port}` }));
  });
}

function findChrome() {
  const cands = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  ];
  return cands.find((c) => fs.existsSync(c));
}

async function connectCdp(port) {
  for (let i = 0; i < 60; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      const page = list.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
      if (page) {
        const ws = new WebSocket(page.webSocketDebuggerUrl);
        await new Promise((ok, bad) => { ws.onopen = ok; ws.onerror = bad; });
        let id = 0;
        const pending = new Map();
        const errors = [];
        ws.onmessage = (ev) => {
          const msg = JSON.parse(ev.data);
          if (msg.id && pending.has(msg.id)) {
            const p = pending.get(msg.id); pending.delete(msg.id);
            if (msg.error) p.reject(new Error(msg.error.message)); else p.resolve(msg.result);
          } else if (msg.method === 'Runtime.exceptionThrown') {
            errors.push(msg.params?.exceptionDetails?.text || 'exception');
          } else if (msg.method === 'Log.entryAdded' && msg.params?.entry?.level === 'error') {
            errors.push(`${msg.params.entry.text} (${msg.params.entry.url || ''})`);
          }
        };
        const send = (method, params = {}) => new Promise((resolve, reject) => {
          const cid = ++id;
          pending.set(cid, { resolve, reject });
          ws.send(JSON.stringify({ id: cid, method, params }));
        });
        await send('Runtime.enable');
        await send('Page.enable');
        await send('Log.enable');
        const ev = async (expr) => {
          const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
          if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + ': ' + (r.exceptionDetails.exception?.description || ''));
          return r.result?.value;
        };
        return { ws, send, ev, errors };
      }
    } catch (_) {}
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error('Could not connect to Chrome CDP');
}

const { server, url } = await startServer();
const chromeBin = findChrome();
if (!chromeBin) throw new Error('Chrome/Edge not found');
const port = 9300 + Math.floor(Math.random() * 400);
const profDir = path.join(ROOT, '_out', `cdp-harness-${Date.now()}`);
fs.mkdirSync(profDir, { recursive: true });

const proc = spawn(chromeBin, [
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${profDir}`,
  '--headless=new',
  '--window-size=1280,720',
  '--enable-webgl',
  '--ignore-gpu-blocklist',
  '--disable-background-timer-throttling',
  '--disable-renderer-backgrounding',
  '--disable-gpu-vsync',
  '--mute-audio',
  '--disable-audio-output',
  '--no-first-run',
  '--no-default-browser-check',
  'about:blank',
], { stdio: 'ignore' });

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let checks = 0;
function assert(cond, msg) { checks++; if (!cond) throw new Error(`UI HARNESS FAIL: ${msg}`); }

try {
  const cdp = await connectCdp(port);
  await cdp.send('Page.navigate', { url });

  // 1. Wait for BootScene -> MenuScene & WASM kernel
  let booted = null;
  for (let i = 0; i < 80; i++) {
    booted = await cdp.ev(`window.CHIRALGAME && window.CHIRALGAME.ready && window.CHIRALGAME.activeScene() === 'MenuScene' ? { v: window.CHIRALGAME.version, k: window.CHIRALGAME.kernelSource, lvls: window.CHIRALGAME.totalLevels, tracks: window.CHIRALGAME.trackCount } : null`);
    if (booted) break;
    await wait(120);
  }
  const EXPECTED_VERSION = fs.readFileSync(path.join(ROOT, 'VERSION'), 'utf8').trim();
  assert(booted, 'Game did not boot to MenuScene');
  assert(booted.v === EXPECTED_VERSION, `Version mismatch: ${booted.v} vs ${EXPECTED_VERSION}`);
  assert(booted.k === 'wasm', `Expected WASM kernel, got ${booted.k}`);
  assert(booted.lvls === 73, `Expected 73 levels, got ${booted.lvls}`);
  assert(booted.tracks === 39, `Expected 39 tracks, got ${booted.tracks}`);

  // 1b. Verify restored v1.64 neon + slowly spinning "(c) 2026 Douglas P. Stoothoff" credit line & snap title screenshot!
  await wait(450);
  const creditInfo = await cdp.ev(`(() => {
    const m = window.CHIRALGAME.game.scene.getScene('MenuScene');
    const ltrs = m && m._creditLetters ? m._creditLetters : [];
    const cw = ltrs.find((l) => l.dir === 1);
    const ccw = ltrs.find((l) => l.dir === -1);
    return {
      count: ltrs.length,
      neon: ltrs.filter((l) => l.neon).length,
      cwRot: cw ? cw.obj.rotation : 0,
      ccwRot: ccw ? ccw.obj.rotation : 0,
    };
  })()`);
  assert(creditInfo.count === 25 && creditInfo.neon === 7, `Bad credit letters: ${JSON.stringify(creditInfo)}`);
  assert(creditInfo.cwRot > 0 && creditInfo.ccwRot < 0, `Credit letters did not spin CW/CCW: ${JSON.stringify(creditInfo)}`);

  // 1c. Verify v3.02 5-rotation title L/R enantiomer cycle, fade-out/fade-in variation engine, 73-mission cutoff & 74th-cycle aggregate pool!
  const cycleInfo = await cdp.ev(`(() => {
    const m = window.CHIRALGAME.game.scene.getScene('MenuScene');
    const mp = m._pools.missionPool.length;
    const ep = m._pools.endlessPool.length;
    const ap = m._pools.aggregatePool.length;
    let c73AllMission = true;
    for (let i = 0; i < 60; i++) {
      const p = m._pickNextMolecule(2 + (i % 72));
      if (p.source !== 'mission') c73AllMission = false;
    }
    let c74Mission = 0, c74Endless = 0;
    for (let i = 0; i < 200; i++) {
      const p = m._pickNextMolecule(74 + i);
      if (p.source === 'mission') c74Mission++;
      else if (p.source === 'endless') c74Endless++;
    }
    // Verify 5-full-rotation trigger & transition completion smoothly renders fade_out -> pause -> fade_in -> steady
    const beforeKey = m._currentMol.key;
    m._rotAccum = 5 * Math.PI * 2 - 0.01;
    m.update(0, 40);
    const enteredFadeOut = m._molPhase === 'fade_out' && m._fx !== null;
    const fxPlan = m._fx ? { out: m._fx.outMethod, inM: m._fx.inMethod, orn: m._fx.ornament, cm: m._fx.colorMode } : null;
    // Step through fade_out -> pause -> fade_in -> steady
    for (let k = 0; k < 120; k++) m.update(0, 35);
    const afterKey = m._currentMol.key;
    const afterCycle = m._molCycle;
    const returnedSteady = m._molPhase === 'steady';
    return { mp, ep, ap, c73AllMission, c74Mission, c74Endless, enteredFadeOut, fxPlan, beforeKey, afterKey, afterCycle, returnedSteady };
  })()`);
  assert(cycleInfo.mp === 73 && cycleInfo.ep === 256 && cycleInfo.ap === 329, `Bad title pools: ${JSON.stringify(cycleInfo)}`);
  assert(cycleInfo.c73AllMission === true, `Cycles <= 73 leaked non-mission molecule!`);
  assert(cycleInfo.c74Mission > 0 && cycleInfo.c74Endless > 0, `Cycle 74+ should pull from aggregate (mission+endless): ${JSON.stringify(cycleInfo)}`);
  assert(cycleInfo.enteredFadeOut && cycleInfo.returnedSteady && cycleInfo.afterCycle === 2 && cycleInfo.afterKey !== cycleInfo.beforeKey, `5-rotation fade transition failed: ${JSON.stringify(cycleInfo)}`);

  // Also exercise ALL 5 extended title representations (Tetra, Square-Planar, Alkene, Chair, Dual-Center) + capture mid-transition & steady screenshots!
  const modesOk = await cdp.ev(`(() => {
    const m = window.CHIRALGAME.game.scene.getScene('MenuScene');
    const seen = [];
    for (const id of [1, 36, 43, 44, 51]) {
      const mol = m._pools.missionPool.find((x) => x.levelId === id);
      m._mountNextMolecule(mol);
      m.update(0, 33);
      seen.push(m._leftGraph.kind + ':' + m._rightGraph.kind);
    }
    return seen;
  })()`);
  assert(modesOk.length === 5 && modesOk.includes('SQUARE_PLANAR:SQUARE_PLANAR') && modesOk.includes('ALKENE_EZ:ALKENE_EZ') && modesOk.includes('CONFORMER_CHAIR:CONFORMER_CHAIR') && modesOk.includes('DUAL_CENTER:DUAL_CENTER'), `Extended title modes failed: ${JSON.stringify(modesOk)}`);

  // Capture a mid-transition screenshot (fade_out of Chair -> Dual-Center) + clean Cisplatin/Tetra steady title screenshots for visual inspection!
  await cdp.ev(`(() => { const m = window.CHIRALGAME.game.scene.getScene('MenuScene'); const chair = m._pools.missionPool.find((x) => x.levelId === 44); const dual = m._pools.missionPool.find((x) => x.levelId === 51); m._mountNextMolecule(chair); m.update(0, 33); m._beginMoleculeTransition(dual); for (let k = 0; k < 16; k++) m.update(0, 35); })()`);
  const fxShot = await cdp.send('Page.captureScreenshot', { format: 'png' });
  fs.mkdirSync(path.join(ROOT, '_out'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, '_out', `title-v${EXPECTED_VERSION.replace('.', '')}-fx.png`), Buffer.from(fxShot.data, 'base64'));
  await cdp.ev(`(() => { const m = window.CHIRALGAME.game.scene.getScene('MenuScene'); for (let k = 0; k < 120; k++) m.update(0, 35); })()`);
  const shot = await cdp.send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(path.join(ROOT, '_out', `title-v${EXPECTED_VERSION.replace('.', '')}.png`), Buffer.from(shot.data, 'base64'));

  // 2. Verify #musicDisplay Rider-spec DOM bar
  const musicText = await cdp.ev(`document.getElementById('musicDisplay')?.innerText || ''`);
  assert(musicText.includes('#1112') && musicText.includes('[DXLIII]') && musicText.includes('1/39'), `Bad musicDisplay: ${musicText}`);

  // 3. Test 12-page Splash Briefing Deck
  await cdp.ev(`window.CHIRALGAME.startScene('SplashScene', { page: 0 })`);
  await wait(200);
  const spActive = await cdp.ev(`window.CHIRALGAME.activeScene()`);
  assert(spActive === 'SplashScene', `Expected SplashScene, got ${spActive}`);
  await cdp.ev(`window.CHIRALGAME.game.scene.getScene('SplashScene')._go(11)`);
  await wait(150);

  // 4. Test 7-Act Level Select Grid
  await cdp.ev(`window.CHIRALGAME.startScene('LevelSelectScene', { act: 6 })`);
  await wait(200);
  assert(await cdp.ev(`window.CHIRALGAME.activeScene()`) === 'LevelSelectScene', 'LevelSelectScene failed');

  // 5. Test ALL 5 Real-Chemistry Modes + 3D Rotation Invariance + Beamline Solve!
  const testLevels = [
    { id: 1,  mode: 'TETRA_3D',        desc: 'L01 Pasteur 3D Tetra + Rotation Invariance' },
    { id: 8,  mode: 'TETRA_3D',        desc: 'L08 L-Cysteine (R) Sulfur CIP Rule' },
    { id: 11, mode: 'TETRA_3D',        desc: 'L11 Noether L-Alanine pH Buffer Zwitterion' },
    { id: 36, mode: 'SQUARE_PLANAR',   desc: 'L36 Cisplatin Square-Planar Pt2+ CIS' },
    { id: 43, mode: 'ALKENE_EZ',       desc: 'L43 E2 Alkene Rigid C=C (E)/(Z)' },
    { id: 44, mode: 'CONFORMER_CHAIR', desc: 'L44 Barton Cyclohexane Chair Ring-Flip' },
    { id: 51, mode: 'DUAL_CENTER',     desc: 'L51 Pasteur 2-Center Tartrate MESO -> Polarimeter -> (2R,3R)' },
  ];

  for (const tl of testLevels) {
    await cdp.ev(`window.CHIRALGAME.startScene('PuzzleScene', { levelId: ${tl.id} })`);
    await wait(220);
    const info = await cdp.ev(`(() => {
      const sc = window.CHIRALGAME.game.scene.getScene('PuzzleScene');
      const s0 = sc._currentBenchSummary();
      // Test 3D rotation invariance on tetrahedral levels
      if (sc._mode === 'TETRA_3D') {
        sc._rotateActive(0.85, 0.42);
      }
      const s1 = sc._currentBenchSummary();
      return { mode: sc._mode, before: s0.label, afterRot: s1.label, isMeso: s0.isMeso };
    })()`);
    assert(info.mode === tl.mode, `${tl.desc}: expected mode ${tl.mode}, got ${info.mode}`);
    assert(info.before === info.afterRot, `${tl.desc}: 3D rotation altered chirality! ${info.before} -> ${info.afterRot}`);

    // Solve the level cleanly!
    if (tl.id === 51) {
      assert(info.isMeso === true, 'L51 should start as MESO (2R,3S)');
      // Switch to C3 and invert -> (2R,3R) active!
      await cdp.ev(`(() => { const sc = window.CHIRALGAME.game.scene.getScene('PuzzleScene'); sc._actionTabCenter(); sc._actionInvert(); sc._actionSend(); })()`);
    } else if (tl.id === 11) {
      // L11: gates=['ph_base','mirror'], target S/-1 -> need R/0 (pH 7 zwitterion)!
      // Starts S/+1 -> press Q (S->R) + Z (+1->0) -> send!
      await cdp.ev(`(() => { const sc = window.CHIRALGAME.game.scene.getScene('PuzzleScene'); sc._actionInvert(); sc._actionCharge(); sc._actionSend(); })()`);
    } else {
      await cdp.ev(`(() => { const sc = window.CHIRALGAME.game.scene.getScene('PuzzleScene'); sc._actionInvert(); sc._actionSend(); })()`);
    }
    await wait(520);
    const solved = await cdp.ev(`window.CHIRALGAME.game.scene.getScene('PuzzleScene')._solved`);
    assert(solved === true, `${tl.desc}: failed to lock receptor!`);
  }

  // 6. Test Level 73 Endless Mode real WASM streak score + Pause + Initials Entry -> High Scores Hall -> Title!
  await cdp.ev(`window.CHIRALGAME.startScene('PuzzleScene', { levelId: 73 })`);
  await wait(220);
  const endScore = await cdp.ev(`(() => {
    const sc = window.CHIRALGAME.game.scene.getScene('PuzzleScene');
    // Match target cleanly
    const sum = sc._currentBenchSummary();
    if (sum.chiralInt !== sum.wantInt) sc._actionInvert();
    sc._actionSend();
    return true;
  })()`);
  await wait(550);
  const scored = await cdp.ev(`window.CHIRALGAME.game.scene.getScene('PuzzleScene')._endlessScore`);
  assert(scored >= 100, `Expected real WASM endless score >= 100, got ${scored}`);

  // Test Pause -> Initials Entry -> Submit -> High Scores Hall -> MenuScene -> Standby [Q][Q]
  await cdp.ev(`(() => {
    const sc = window.CHIRALGAME.game.scene.getScene('PuzzleScene');
    sc._togglePause();
    sc._openInitialsEntry();
    sc._initChars = ['E', 'M', 'N'];
    sc._submitInitials();
  })()`);
  await wait(220);
  assert(await cdp.ev(`window.CHIRALGAME.activeScene()`) === 'SplashScene', 'Initials submit should open High Scores Hall');

  await cdp.ev(`window.CHIRALGAME.startScene('MenuScene')`);
  await wait(220);
  await cdp.ev(`(() => { const m = window.CHIRALGAME.game.scene.getScene('MenuScene'); m._openSaveRegister(); m._closeOverlay(); m._handleExitStep(); m._handleExitStep(); })()`);
  await wait(150);
  assert(await cdp.ev(`window.CHIRALGAME.game.scene.getScene('MenuScene')._standby`) === true, '2-step Exit Standby failed');

  assert(cdp.errors.length === 0, `Browser runtime errors: ${cdp.errors.join(' | ')}`);
  console.log(`UI CHIRAL HARNESS PASS: ${checks} assertions · WASM · 5 chem modes · 3D invariance · 39 tracks · Initials/Hall/Save/Exit · 0 errors`);
} finally {
  try { proc.kill('SIGKILL'); } catch (_) {}
  server.close();
  try { fs.rmSync(profDir, { recursive: true, force: true }); } catch (_) {}
}
