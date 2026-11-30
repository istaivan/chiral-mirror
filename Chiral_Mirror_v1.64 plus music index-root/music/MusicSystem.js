// ─── MusicSystem.js — Chiral Mirror: Noether's Invariants ────────────────────
// Music engine transplanted from Clover Delve v3.62 by Douglas P Stoothoff.
// Contains:
//   • MidiSynth   — instrument-aware Web Audio MIDI player (verbatim from CD)
//   • MusicManager — track database, playback control, now-playing display
//
// DATABASE NOTE: The music[] array below is intentionally sparse.
// Fields left blank (empty string '' or omitted) are handled gracefully:
//   - A track with no url silently skips loading and playback.
//   - A track with no title_label shows "No Track Loaded" in the display.
//   - Streaming service buttons only render when the URL is a valid http/https string.
//
// HOW TO ADD TRACKS:
//   1. Drop the mp3 file into assets/  (e.g. assets/titlebgm.mp3)
//   2. Drop midi files into assets/  (same folder as mp3s)
//   3. Fill in the corresponding entry below — url, title_label, and any
//      streaming URLs you have. Leave fields you don't have yet as ''.
//
// ASSET PATHS follow exactly the same convention as Clover Delve:
//   mp3  → 'assets/<key>.mp3'
//   midi → 'assets/<filename>.mid'
//
// ─────────────────────────────────────────────────────────────────────────────

// ═══════════════════════════════════════════════════════════════════
// MIDI SYNTH ENGINE v2 — instrument-aware Web Audio MIDI player
// Transplanted verbatim from Clover Delve v3.62 (Douglas P Stoothoff)
//
// Instrument profiles, synthesis approach, and reverb implementation
// are unchanged. Only the MIDI_INSTRUMENT_PROFILES lookup table below
// needs to be updated when new MIDI tracks are added to the database.
// ═══════════════════════════════════════════════════════════════════

// Per-track instrument profile lookup.
// Add entries here when you add MIDI tracks to the music[] database.
// Available profiles: 'harp_irish', 'harp_welsh', 'piano_erard',
//                     'piano_voice', 'strings_fiddle'
// Per-track channel palette. Each entry is an array of instrument profiles,
// one per MIDI channel (wraps if more channels than palette entries).
// Multiple entries give genuine multi-timbre rendering across voices.
// All profiles used here are softened for ambient puzzle-game use.
//
// Available profiles:
//   'piano_erard'   — triangle + sine 2nd harmonic, medium attack, keyboard feel
//   'harp_irish'    — sawtooth + bandpass, instant attack, long free decay
//   'harp_welsh'    — like harp_irish but warmer
//   'strings_fiddle'— sawtooth + LFO vibrato, bowed texture
//   'flute_soft'    — sine + lowpass, slow attack, breathy, very soft
//   'celesta_soft'  — triangle + high sine, bell-like, short decay, soft
//   'strings_soft'  — sine + gentle LFO, slow bow-attack, sustained warmth
const MIDI_CHANNEL_PALETTES = {
    // ── Bach Lute Suite BWV 1000 ────────────────────────────────────────────
    // Three soft voices: plucked harp for the main lines, flute for inner
    // voices, celesta for ornamental figures.
    'midi-bwv1000':         ['harp_irish', 'flute_soft', 'celesta_soft'],

    // ── Bach Sinfonia 29 in E minor ─────────────────────────────────────────
    // Three-voice contrapuntal writing — each voice gets its own gentle timbre.
    // Volume further halved by volumeScale in the database entry.
    'midi-bwv1043':         ['flute_soft', 'celesta_soft', 'strings_soft'],

    // ── Bach 14 Canons BWV 1087 ─────────────────────────────────────────────
    // All 14 canons play simultaneously — extremely dense polyphony.
    // Using only piano_erard (2 oscs/note) to stay within Web Audio node limits.
    // 3-voice palette caused 50-100 simultaneous oscillators → browser throttling.
    'midi-bwv1087':         ['piano_erard'],

    // ── Purcell — Rondeau from Abdelazer ────────────────────────────────────
    // Quasi-harpsichord melody + two soft colour voices.
    'midi-purcell-rondeau': ['piano_erard', 'flute_soft', 'celesta_soft'],

    // ── Scarlatti sonatas ────────────────────────────────────────────────────
    // Harpsichord-dominant; inner voices softened.
    'midi-scarlatti-k96':   ['piano_erard', 'flute_soft', 'celesta_soft'],
    'midi-scarlatti-k531':  ['piano_erard', 'flute_soft', 'celesta_soft'],
    'midi-scarlatti-k491':  ['piano_erard', 'flute_soft', 'celesta_soft'],
};

export class MidiSynth {
    // ── SMF binary parser ──────────────────────────────────────────
    static parseVarLen(buf, pos) {
        let val = 0, b;
        do { b = buf[pos++]; val = (val << 7) | (b & 0x7f); } while (b & 0x80);
        return { val, pos };
    }

    static parseMidi(buf) {
        const u8  = new Uint8Array(buf);
        const u16 = (p) => (u8[p] << 8) | u8[p+1];
        const u32 = (p) => (u8[p] << 24) | (u8[p+1] << 16) | (u8[p+2] << 8) | u8[p+3];
        if (u32(0) !== 0x4d546864) return null;
        const format   = u16(8);
        const numTracks= u16(10);
        const division = u16(12);
        const tracks   = [];
        let pos = 14;
        for (let t = 0; t < numTracks; t++) {
            if (u32(pos) !== 0x4d54726b) break;
            const len = u32(pos + 4);
            pos += 8;
            const events = [];
            let absTime = 0;
            let runStatus = 0;
            const end = pos + len;
            while (pos < end) {
                const dtObj = MidiSynth.parseVarLen(u8, pos);
                pos = dtObj.pos;
                absTime += dtObj.val;
                let status = u8[pos];
                if (status & 0x80) { runStatus = status; pos++; }
                else { status = runStatus; }
                const type = status & 0xf0;
                const ch   = status & 0x0f;
                if (type === 0x80 || type === 0x90) {
                    const note = u8[pos++], vel = u8[pos++];
                    events.push({ time: absTime, type: (type === 0x90 && vel > 0) ? 'noteOn' : 'noteOff', ch, note, vel });
                } else if (type === 0xa0) { pos += 2; }
                else if (type === 0xb0) { pos += 2; }
                else if (type === 0xc0) { pos++; }
                else if (type === 0xd0) { pos++; }
                else if (type === 0xe0) { pos += 2; }
                else if (status === 0xff) {
                    const meta = u8[pos++];
                    const mLen = MidiSynth.parseVarLen(u8, pos);
                    pos = mLen.pos;
                    if (meta === 0x51) {
                        const us = (u8[pos] << 16) | (u8[pos+1] << 8) | u8[pos+2];
                        events.push({ time: absTime, type: 'tempo', uspb: us });
                    }
                    pos += mLen.val;
                } else if (status === 0xf0 || status === 0xf7) {
                    const sLen = MidiSynth.parseVarLen(u8, pos);
                    pos = sLen.pos + sLen.val;
                } else { pos++; }
            }
            tracks.push(events);
            pos = end;
        }
        return { format, division, tracks };
    }

    static midiFreq(note) { return 440 * Math.pow(2, (note - 69) / 12); }

    // Persistent canon cursor: survives stop()/play() cycles so we advance
    // through the canons rather than always restarting from canon 1.
    static _canonCursors = {};

    // ── Constructor ───────────────────────────────────────────────
    // key:    track key string (matches MIDI_INSTRUMENT_PROFILES lookup)
    // url:    path to .mid file
    // volume: master volume scalar (0–1)
    constructor(key, url, volume = 0.06, tempoScale = 1.0, trackMode = 'merge', canonNames = null) {
        this.key        = key;
        this.url        = url;
        this.volume     = volume;
        this.tempoScale = tempoScale;
        this.trackMode  = trackMode;    // 'merge' | 'sequential' (one track at a time)
        this.canonNames = canonNames;   // array of canon subtitle strings (optional)
        // Palette: array of profiles, one per MIDI channel (wraps). Falls back to
        // ['piano_erard'] for unknown keys, giving legacy single-profile behaviour.
        this.palette    = MIDI_CHANNEL_PALETTES[key] || ['piano_erard'];
        // For sequential mode: which track index to play next
        this._canonIdx  = (MidiSynth._canonCursors && MidiSynth._canonCursors[key]) || 0;
        this._ctx       = null;
        this._timers    = [];
        this._active    = false;
        this._gainMaster = null;
    }

    // ch: MIDI channel (9 = percussion)
    _makeOsc(freq, profile, vel, ch, startTime, ctx, dest) {
        const gain = ctx.createGain();
        gain.connect(dest);
        const velScale = vel / 127;
        if (ch === 9) return; // skip percussion
        if (profile === 'harp_irish' || profile === 'harp_welsh') {
            const osc = ctx.createOscillator();
            osc.type = 'sawtooth';
            osc.frequency.value = freq;
            const bp = ctx.createBiquadFilter();
            bp.type = 'bandpass';
            bp.frequency.value = freq * 1.5;
            bp.Q.value = profile === 'harp_welsh' ? 1.5 : 2.0;
            osc.connect(bp); bp.connect(gain);
            const warmth = profile === 'harp_welsh' ? 0.85 : 1.0;
            gain.gain.setValueAtTime(0, startTime);
            gain.gain.linearRampToValueAtTime(this.volume * velScale * 0.4 * warmth, startTime + 0.002);
            gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 3.5);
            osc.start(startTime);
            osc.stop(startTime + 3.6);
        } else if (profile === 'piano_erard' || profile === 'piano_voice') {
            const osc1 = ctx.createOscillator();
            osc1.type = 'triangle';
            osc1.frequency.value = freq;
            const osc2 = ctx.createOscillator();
            osc2.type = 'sine';
            osc2.frequency.value = freq * 2;
            const g2 = ctx.createGain();
            g2.gain.value = 0.15;
            osc1.connect(gain);
            osc2.connect(g2); g2.connect(gain);
            // Start from 0.0001 not 0 — prevents discontinuous click when
            // a previous note's setTargetAtTime is still decaying on this node.
            gain.gain.setValueAtTime(0.0001, startTime);
            gain.gain.linearRampToValueAtTime(this.volume * velScale * 0.35, startTime + 0.008);
            gain.gain.setTargetAtTime(this.volume * velScale * 0.21, startTime + 0.008, 0.1);
            osc1.start(startTime); osc2.start(startTime);
            return { gain, oscs: [osc1, osc2], profile };
        } else if (profile === 'strings_fiddle') {
            const osc = ctx.createOscillator();
            osc.type = 'sawtooth';
            osc.frequency.value = freq;
            const lfo = ctx.createOscillator();
            lfo.frequency.value = 5.5;
            const lfoGain = ctx.createGain();
            lfoGain.gain.value = freq * 0.05;
            lfo.connect(lfoGain); lfoGain.connect(osc.frequency);
            osc.connect(gain);
            gain.gain.setValueAtTime(0, startTime);
            gain.gain.linearRampToValueAtTime(this.volume * velScale * 0.3, startTime + 0.035);
            lfo.start(startTime); osc.start(startTime);
            return { gain, oscs: [osc, lfo], profile };
        } else if (profile === 'flute_soft') {
            // Soft ambient woodwind — sine fundamental + very quiet 2nd harmonic.
            // Pure sine has no brass buzz or string edge. Low-pass filter rounds
            // off any remaining brightness. Slow attack (40ms) and long release
            // (200ms) give a breathy, glassy quality suited for puzzle ambience.
            const osc1 = ctx.createOscillator();
            osc1.type = 'sine';
            osc1.frequency.value = freq;
            const osc2 = ctx.createOscillator();
            osc2.type = 'sine';
            osc2.frequency.value = freq * 2;
            const g2 = ctx.createGain();
            g2.gain.value = 0.06;
            const lp = ctx.createBiquadFilter();
            lp.type = 'lowpass';
            lp.frequency.value = Math.min(freq * 4, 6000);
            lp.Q.value = 0.5;
            osc1.connect(lp); lp.connect(gain);
            osc2.connect(g2); g2.connect(gain);
            // 12ms attack — fast enough for 16th-note melodic runs at allegro tempo.
            // 40ms was causing inaudibility on short notes in the Sinfonia.
            gain.gain.setValueAtTime(0.0001, startTime);  // avoid click on ramp start
            gain.gain.linearRampToValueAtTime(this.volume * velScale * 0.25, startTime + 0.012);
            gain.gain.setTargetAtTime(this.volume * velScale * 0.18, startTime + 0.012, 0.10);
            osc1.start(startTime); osc2.start(startTime);
            // lp is a BiquadFilterNode — no .stop() method — keep out of oscs[]
            return { gain, oscs: [osc1, osc2], profile };

        } else if (profile === 'celesta_soft') {
            // Bell-like celesta / music-box — triangle fundamental + quiet high
            // sine (4th harmonic adds shimmer). Very fast attack (5ms — the click
            // is intentional, like a mallet), then exponential decay with no
            // sustain. Naturally quiet; suited for melodic ornaments.
            const osc1 = ctx.createOscillator();
            osc1.type = 'triangle';
            osc1.frequency.value = freq;
            const osc2 = ctx.createOscillator();
            osc2.type = 'sine';
            osc2.frequency.value = freq * 4;   // 4th harmonic: glassy shimmer
            const g2 = ctx.createGain();
            g2.gain.value = 0.08;
            osc1.connect(gain); osc2.connect(g2); g2.connect(gain);
            // Fast attack then natural bell decay using setTargetAtTime.
            // Robust cross-browser: no chained exponential ramps.
            gain.gain.setValueAtTime(0, startTime);
            gain.gain.linearRampToValueAtTime(this.volume * velScale * 0.18, startTime + 0.005);
            // Two-stage decay: quick initial drop then slow tail
            gain.gain.setTargetAtTime(this.volume * velScale * 0.06, startTime + 0.005, 0.09);
            gain.gain.setTargetAtTime(0.00001,                        startTime + 0.3,  0.40);
            osc1.start(startTime); osc2.start(startTime);
            osc1.stop(startTime + 2.2); osc2.stop(startTime + 2.2);
            return { gain, oscs: [osc1, osc2], profile };

        } else if (profile === 'strings_soft') {
            // Soft bowed strings — sine (not sawtooth) removes harsh edge,
            // very slow gentle LFO (2Hz, tiny depth) gives warmth without
            // sounding like a fiddle. Slow 50ms bow-attack, smooth release.
            const osc = ctx.createOscillator();
            osc.type = 'sine';
            osc.frequency.value = freq;
            const lfo = ctx.createOscillator();
            lfo.frequency.value = 2.0;              // slower, gentler vibrato than strings_fiddle
            const lfoGain = ctx.createGain();
            lfoGain.gain.value = freq * 0.008;      // very small depth — almost imperceptible
            lfo.connect(lfoGain); lfoGain.connect(osc.frequency);
            // Quiet second harmonic for slight body
            const osc2 = ctx.createOscillator();
            osc2.type = 'sine';
            osc2.frequency.value = freq * 2;
            const g2 = ctx.createGain();
            g2.gain.value = 0.10;
            osc.connect(gain); osc2.connect(g2); g2.connect(gain);
            // Slow bow-like attack (50ms), soft sustain
            gain.gain.setValueAtTime(0.0001, startTime);
            gain.gain.linearRampToValueAtTime(this.volume * velScale * 0.19, startTime + 0.050);
            gain.gain.setTargetAtTime(this.volume * velScale * 0.13, startTime + 0.050, 0.15);
            lfo.start(startTime); osc.start(startTime); osc2.start(startTime);
            return { gain, oscs: [osc, osc2, lfo], profile };
        }
        return { gain, oscs: [], profile };
    }

    _releaseNote(noteObj, releaseTime) {
        if (!noteObj) return;
        const { gain, oscs, profile } = noteObj;
        if (profile === 'harp_irish' || profile === 'harp_welsh') return;
        if (profile === 'strings_fiddle') {
            gain.gain.cancelScheduledValues(releaseTime);
            gain.gain.setTargetAtTime(0, releaseTime, 0.03);
            oscs.forEach(o => { try { o.stop(releaseTime + 0.15); } catch(e) {} });
        } else if (profile === 'flute_soft') {
            // Longer, breathy fade — 200ms time constant feels like breath ending
            gain.gain.cancelScheduledValues(releaseTime);
            gain.gain.setTargetAtTime(0, releaseTime, 0.20);
            oscs.forEach(o => { try { o.stop(releaseTime + 0.90); } catch(e) {} });
        } else if (profile === 'celesta_soft') {
            // Celesta decays naturally — on noteOff just accelerate the existing fade
            gain.gain.cancelScheduledValues(releaseTime);
            gain.gain.setTargetAtTime(0.00001, releaseTime, 0.12);
            oscs.forEach(o => { try { o.stop(releaseTime + 0.6); } catch(e) {} });
        } else if (profile === 'strings_soft') {
            // Smooth, gentle bow-off — 150ms time constant
            gain.gain.cancelScheduledValues(releaseTime);
            gain.gain.setTargetAtTime(0, releaseTime, 0.15);
            oscs.forEach(o => { try { o.stop(releaseTime + 0.70); } catch(e) {} });
        } else {
            gain.gain.cancelScheduledValues(releaseTime);
            gain.gain.setTargetAtTime(0, releaseTime, 0.06);
            oscs.forEach(o => { try { o.stop(releaseTime + 0.4); } catch(e) {} });
        }
    }

    play() {
        if (this._active) return;
        this._active = true;
        fetch(this.url)
            .then(r => r.arrayBuffer())
            .then(buf => {
                if (!this._active) return;
                const parsed = MidiSynth.parseMidi(buf);
                if (!parsed) throw new Error('Bad MIDI header');
                this._ctx = new (window.AudioContext || window.webkitAudioContext)();

                // ── Audio graph: dry signal + light reverb via two delay lines ──
                const masterGain = this._ctx.createGain();
                masterGain.gain.value = 1.0;
                this._gainMaster = masterGain;
                const dry = this._ctx.createGain(); dry.gain.value = 0.72;
                const wet = this._ctx.createGain(); wet.gain.value = 0.28;
                const d1  = this._ctx.createDelay(0.1); d1.delayTime.value  = 0.023;
                const d2  = this._ctx.createDelay(0.1); d2.delayTime.value  = 0.037;
                const fb1 = this._ctx.createGain(); fb1.gain.value = 0.22;
                const fb2 = this._ctx.createGain(); fb2.gain.value = 0.22;
                masterGain.connect(dry); dry.connect(this._ctx.destination);
                masterGain.connect(d1); d1.connect(fb1); fb1.connect(d1); d1.connect(wet);
                masterGain.connect(d2); d2.connect(fb2); fb2.connect(d2); d2.connect(wet);
                wet.connect(this._ctx.destination);

                // ── Parse events, honouring trackMode ─────────────────────
                const allEvents = [];
                let globalTempo = 500000;
                parsed.tracks.forEach(track => {
                    track.forEach(ev => { if (ev.type === 'tempo') globalTempo = ev.uspb; });
                });

                if (this.trackMode === 'sequential') {
                    // BWV 1087 and other multi-work files: play one track at a
                    // time in manuscript order, cycling.  Each canon is a
                    // self-contained piece — correct polyphony, no note flood.
                    const noteTracks = parsed.tracks.filter(tr =>
                        tr.some(ev => ev.type === 'noteOn' || ev.type === 'noteOff')
                    );
                    if (noteTracks.length === 0) {
                        parsed.tracks.forEach(tr =>
                            tr.forEach(ev => { if (ev.type !== 'tempo') allEvents.push(ev); })
                        );
                    } else {
                        const idx = this._canonIdx % noteTracks.length;
                        this._canonIdx = (idx + 1) % noteTracks.length;
                        MidiSynth._canonCursors[this.key] = this._canonIdx;
                        this._currentCanonName = this.canonNames ? this.canonNames[idx] : null;
                        this._currentCanonNum  = idx + 1;
                        this._totalCanons      = noteTracks.length;
                        noteTracks[idx].forEach(ev => {
                            if (ev.type !== 'tempo') allEvents.push(ev);
                        });
                    }
                } else {
                    // Normal merge: all tracks combined (correct for all other MIDIs)
                    parsed.tracks.forEach(track => {
                        track.forEach(ev => { if (ev.type !== 'tempo') allEvents.push(ev); });
                    });
                }

                allEvents.sort((a, b) => a.time - b.time);
                const tickSec = (globalTempo / 1e6 / parsed.division) / this.tempoScale;
                const lastTick = allEvents.length ? allEvents[allEvents.length - 1].time : 0;

                // ── Schedule all events at once ────────────────────────────
                // A generous start offset (0.35 s) lets the AudioContext and
                // JavaScript engine absorb the burst of createOscillator calls
                // before the first notes are due.  This is a simple, robust
                // approach that avoids the timing drift introduced by the
                // previous chunked-window scheduler.
                const START_OFFSET = 0.35;
                const now = this._ctx.currentTime + START_OFFSET;
                const activeNotes = {};

                allEvents.forEach(ev => {
                    const t = now + ev.time * tickSec;
                    if (ev.type === 'noteOn') {
                        const _prof  = this.palette[ev.ch % this.palette.length];
                        const noteObj = this._makeOsc(
                            MidiSynth.midiFreq(ev.note), _prof, ev.vel, ev.ch,
                            t, this._ctx, masterGain
                        );
                        if (noteObj) activeNotes[`${ev.ch}_${ev.note}`] = noteObj;
                    } else if (ev.type === 'noteOff') {
                        const k = `${ev.ch}_${ev.note}`;
                        if (activeNotes[k]) { this._releaseNote(activeNotes[k], t); delete activeNotes[k]; }
                    }
                });

                // Loop: schedule restart just before the piece ends
                const loopDelay = Math.max(2000, (lastTick * tickSec + 3) * 1000);
                const loopTid = setTimeout(() => { if (this._active) { this.stop(); this.play(); } }, loopDelay);
                this._timers.push(loopTid);
            })
            .catch(() => { /* MIDI file missing — fail silently */ });
    }

    stop() {
        this._active = false;
        this._timers.forEach(t => clearTimeout(t));
        this._timers = [];
        if (this._ctx) {
            try { this._ctx.close(); } catch(e) {}
            this._ctx = null;
        }
    }

    setVolume(v) {
        this.volume = v;
        if (this._gainMaster) this._gainMaster.gain.setTargetAtTime(v / 0.06, this._ctx.currentTime, 0.05);
    }
}

// ═══════════════════════════════════════════════════════════════════
// MUSIC MANAGER
// Adapted from Clover Delve v3.62 for Chiral Mirror.
//
// Key differences from CD original:
//   • Uses Chiral Mirror's Space Mono + Rajdhani fonts for display
//   • Color constants inlined (no G/C global dependency)
//   • Music database is blank-by-default with graceful missing-file handling
//   • Volume localStorage key is 'chiralmirror_volumes'
//   • No sound effects table (Chiral Mirror doesn't use this system for SFX)
//   • splashMusic = tracks keyed 'titlebgm' and 'hi-entry-bgm'
//   • gameMusic   = all other tracks
// ═══════════════════════════════════════════════════════════════════

// ── Display constants (inlined to avoid dependency on Chiral Mirror globals) ──
const NP_FONT_TITLE  = '"Press Start 2P"';  // track title — matches CD exactly
const NP_FONT_AUTHOR = '"Press Start 2P"';  // "by Douglas P Stoothoff"
const NP_COLOR_TITLE  = '#e8f4f8';           // COLORS.TEXT_BRIGHT
const NP_COLOR_AUTHOR = '#aaaaaa';           // subtle grey, matches CD '#ccc'
const NP_COLOR_NOTE   = '#b388ff';           // COLORS.TEXT_VIOLET for note glyphs
const NP_COLOR_MIDI   = '#00bcd4';           // cyan for MIDI composer credit
const NP_COLOR_DIM    = '#4a6a7a';           // COLORS.TEXT_DIM
const NP_NOTE_GLYPH   = '♪';
const NP_NOTES_GLYPH  = '♫';

export class MusicManager {
    constructor(game) {
        this.game    = game;
        this.scene   = null;

        // ── MUSIC DATABASE ────────────────────────────────────────────────────
        // Entries with empty url will be skipped on preload and playback.
        // Fill in fields as you acquire files and streaming URLs.
        //
        // REQUIRED fields:
        //   key          — unique identifier string (no spaces)
        //   url          — relative path to asset file, or '' if not yet acquired
        //   title_label  — display name, or '' for "No Track Loaded"
        //
        // OPTIONAL fields:
        //   release_number — catalogue number shown in DPS stamp
        //   album          — album name shown below release number
        //   composer       — for MIDI tracks; shown instead of "by Douglas P Stoothoff"
        //   catalogue_note — scholarly note for MIDI tracks (shown as sub-line)
        //   isMidi         — true for MIDI tracks (uses MidiSynth instead of Phaser audio)
        //   spotify        — https://... URL or '' / omit
        //   apple          — https://... URL or '' / omit
        //   soundcloud     — https://... URL or '' / omit
        //   tidal          — https://... URL or '' / omit
        //   amazon         — https://... URL or '' / omit
        //
        this.music = [
            // ─── Title screen ─────────────────────────────────────────────────
            // Asset: assets/titlebgm.mp3
            {
                key:            'titlebgm',
                url:            'assets/titlebgm.mp3',
                title_label:    'Lab-Born Vengeance',
                release_number: 'DXLIII',
                album:          'Kantakainen',
                spotify:        'https://open.spotify.com/track/78KUxMpsn2tdsMVk3UUf5A',
                soundcloud:     'https://soundcloud.com/doug-stoothoff/lab-born-vengeance',
                tidal:          'http://www.tidal.com/track/508282022',
                amazon:         'https://music.amazon.com/tracks/B0GRTQ7NZ7/?ref=dm_ff_amazonmusic_3p',
                apple:          'https://geo.music.apple.com/us/album/lab-born-vengeance/1883628601?i=1883628602&app=music&ls=1',
            },

            // ─── High-score / Endless Mode leaderboard ───────────────────────
            // Asset: assets/hi-entry-bgm.mp3
            {
                key:            'hi-entry-bgm',
                url:            'assets/hi-entry-bgm.mp3',
                title_label:    'Procession Of The Luminaries',
                release_number: 'DXX',
                album:          'Milostivъ / Milostivŭ',
                spotify:        'https://open.spotify.com/track/3So9yqTyhftNXjTxUQM2Dz',
                soundcloud:     'https://soundcloud.com/doug-stoothoff/mirror-fall-ost-04-procession-of-the-luminaries',
                tidal:          'http://www.tidal.com/track/492595000',
                amazon:         'https://music.amazon.com/tracks/B0GJZYDPZJ/?ref=dm_ff_amazonmusic_3p',
                apple:          'https://geo.music.apple.com/us/album/mirror-fall-official-original-soundtrack-04-procession/1871886164?i=1871886165&app=music&ls=1',
            },

            // ─── Gameplay background tracks ───────────────────────────────────
            // All in assets/ — selected randomly during gameplay; M key shuffles.
            {
                key:            'bgm01',
                url:            'assets/bgm01.mp3',
                title_label:    'Mermaid With Elk',
                release_number: 'DXXXIV',
                album:          'Kantakainen',
                spotify:        'https://open.spotify.com/track/0OMAiIgGbmiUIoJznYLL1e',
                soundcloud:     'https://soundcloud.com/doug-stoothoff/mermaid-with-elk',
                tidal:          'http://www.tidal.com/track/499313521',
                amazon:         'https://music.amazon.com/tracks/B0GT2BFMSF/?ref=dm_ff_amazonmusic_3p',
                apple:          'https://geo.music.apple.com/us/album/mermaid-with-elk/1886458120?i=1886458122&app=music&ls=1',
            },
            {
                key:            'bgm02',
                url:            'assets/bgm02.mp3',
                title_label:    'See, But I’m Harmless! (Very Slight Alpha)',
                release_number: 'CCXXVIIIᴬ',
                album:          'Strastь nъ / Strastįnŭ',
                spotify:        'https://open.spotify.com/track/5YlDf4tBVmbRMN9WovxwF0',
                soundcloud:     'https://soundcloud.com/doug-stoothoff/see-but-im-harmless-very-slight-alpha',
                tidal:          'http://www.tidal.com/track/483871211',
                amazon:         'https://www.amazon.com/dp/B0GBH43XBJ?linkCode=osi&th=1&psc=1',
                apple:          'https://geo.music.apple.com/us/album/see-but-im-harmless-very-slight-alpha/1863241536?i=1863241537&app=music&ls=1',
            },
            {
                key:            'bgm03',
                url:            'assets/bgm03.mp3',
                title_label:    'Platypus (Alpha Remaster)',
                release_number: 'CCXXXIXᴬ',
                album:          'Strastь nъ / Strastįnŭ',
                spotify:        'https://open.spotify.com/track/1436NwAXQFPXIxIL6Za1E3',
                soundcloud:     'https://soundcloud.com/doug-stoothoff/platypus-alpha-remaster',
                tidal:          'http://www.tidal.com/track/483871684',
                amazon:         'https://music.amazon.com/tracks/B0GBH3M5KH/?ref=dm_ff_amazonmusic_3p',
                apple:          'https://geo.music.apple.com/us/album/platypus-alpha-remaster/1863247843?i=1863247844&app=music&ls=1',
            },
            {
                key:            'bgm04',
                url:            'assets/bgm04.mp3',
                title_label:    'Halcyon Serenity',
                release_number: 'CCXXXIXᴬ',
                album:          'SamassḤEsra / SamāššEšrā',
                spotify:        'https://open.spotify.com/track/28SBb88auGLqAlPyGvnDAg',
                soundcloud:     'https://soundcloud.com/doug-stoothoff/palimpsest-of-fallen-hegemony-02-halcyon-serenity',
                tidal:          'http://www.tidal.com/track/422826732',
                amazon:         'https://music.amazon.com/albums/B0DZVZVB6T/?trackAsin=B0DZVZ39YF&do=play&ref=dm_ff_amazonmusic.3p',
                apple:          'https://geo.music.apple.com/us/album/palimpsest-of-fallen-hegemony-halcyon-serenity/1805368293?i=1805368296&app=music&ls=1',
            },
            {
                key:            'bgm05',
                url:            'assets/bgm05.mp3',
                title_label:    'Where Has The Rhumb Gone?',
                release_number: 'CCCXCIX',
                album:          'SamassḤEsra / SamāššEšrā',
                spotify:        'https://open.spotify.com/track/17MKNqGjUTncJCqjNQ8jNj',
                soundcloud:     'https://soundcloud.com/doug-stoothoff/where-has-the-rhumb-gone-submission-for-wncj-11-hosted-by-emscottish-for-itchio?in=doug-stoothoff/sets/cool-ambient-19',
                tidal:          'http://www.tidal.com/track/426987374',
                amazon:         'https://music.amazon.com/albums/B0F2Z9SWLG/?trackAsin=B0F2ZBTVMB&do=play&ref=dm_ff_amazonmusic.3p',
                apple:          'https://geo.music.apple.com/us/album/where-has-the-rhumb-gone-submission-for-wncj-11/1805368293?i=1805368304&app=music&ls=1',
            },
            {
                key:            'bgm06',
                url:            'assets/bgm06.mp3',
                title_label:    'Octadic Rumpus Scherzo',
                release_number: 'CCCLXXXIX',
                album:          'SamassḤEsra / SamāššEšrā',
                spotify:        'https://open.spotify.com/track/3HJwvVG8Kmu06BRszZ2tDd',
                soundcloud:     'https://soundcloud.com/doug-stoothoff/octadic-rumpus-scherzo',
                tidal:          'http://www.tidal.com/track/422379200',
                amazon:         'https://www.amazon.com/dp/B0DZLXLSVM?linkCode=osi&th=1&psc=1',
                apple:          'https://geo.music.apple.com/us/album/octadic-rumpus-scherzo-submission-for-weekly-note-composing/1800839285?i=1800839286&app=music&ls=1',
            },
            {
                key:            'bgm07',
                url:            'assets/bgm07.mp3',
                title_label:    'Squall’s Serenade',
                release_number: 'CDLX',
                album:          'Směrěnъ / Smeren',
                spotify:        'https://open.spotify.com/track/4mYAnLUFIBA5NRxMCsOFbc',
                soundcloud:     'https://soundcloud.com/doug-stoothoff/age-treachery-squalls-serenade',
                tidal:          'http://www.tidal.com/track/464694592',
                amazon:         'https://www.amazon.com/dp/B0FQ3YF8VQ?linkCode=osi&th=1&psc=1',
                apple:          'https://geo.music.apple.com/us/album/age-treachery-squalls-serenade/1838470366?i=1838470367&app=music&ls=1',
            },
            {
                key:            'bgm08',
                url:            'assets/bgm08.mp3',
                title_label:    'Footprints In The Fog',
                release_number: 'CDLXI',
                album:          'Směrěnъ / Smeren',
                spotify:        'https://open.spotify.com/track/5SRVBY8AOVqDOVjLGVFRMN',
                soundcloud:     'https://soundcloud.com/doug-stoothoff/age-treachery-footprints-in-the-fog',
                tidal:          'http://www.tidal.com/track/459119992',
                amazon:         'https://www.amazon.com/dp/B0FQ3WGZ83?linkCode=osi&th=1&psc=1',
                apple:          'https://geo.music.apple.com/us/album/age-treachery-footprints-in-the-fog/1838590666?i=1838590669&app=music&ls=1',
            },
            {
                key:            'bgm09',
                url:            'assets/bgm09.mp3',
                title_label:    'The Frother You Are From Me, The More Ristretto I Get',
                release_number: 'CDLXIX',
                album:          'Směrěnъ / Smeren',
                spotify:        'https://open.spotify.com/track/5ZLZlP1oh0ID2W1NhDCo07',
                soundcloud:     'https://soundcloud.com/doug-stoothoff/the-frother-you-are-from-me-the-more-ristretto-i-get',
                tidal:          'http://www.tidal.com/track/463304272',
                amazon:         'https://www.amazon.com/dp/B0FSX3PWM7?linkCode=osi&th=1&psc=1',
                apple:          'https://geo.music.apple.com/us/album/the-frother-you-are-from-me-the-more-ristretto-i-get/1842733422?i=1842733423&app=music&ls=1',
            },
            {
                key:            'bgm10',
                url:            'assets/bgm10.mp3',
                title_label:    'Double Tall Hazelnut Breve',
                release_number: 'CXXVIII',
                album:          'Hepta',
                spotify:        'https://open.spotify.com/track/6CCjepjD9OEk5mxbVsGOsJ',
                soundcloud:     'https://soundcloud.com/doug-stoothoff/double-tall-hazelnut-breve',
                tidal:          'http://www.tidal.com/track/316673308',
                amazon:         'https://www.amazon.com/dp/B0CJ6VX3TP?linkCode=osi&th=1&psc=1',
                apple:          'https://geo.music.apple.com/us/album/double-tall-hazelnut-breve/1707678215?i=1707678216&app=music&ls=1',
            },
            {
                key:            'bgm11',
                url:            'assets/bgm11.mp3',
                title_label:    'All Deeds By Whomsoever Done',
                release_number: 'CCXVI',
                album:          'TreDeka',
                spotify:        '',
                soundcloud:     'https://soundcloud.com/doug-stoothoff/all-deeds-by-whomsoever-done',
                tidal:          '',
                amazon:         '',
                apple:          '',
            },

            // ─── Baroque MIDI tracks ──────────────────────────────────────────
            // No streaming URLs — public domain compositions.
            // Played by MidiSynth engine; mixed into gameplay shuffle with M key.
            {
                key:            'midi-bwv1000',
                url:            'assets/bwv1000.mid',
                title_label:    'Lute Suite in E minor, BWV 1000',
                release_number: 'BWV 1000',
                composer:       'Johann Sebastian Bach (1685–1750)',
                catalogue_note: 'Lute version of BWV 1001 Sonata No. 1 (Violin). Transcribed for lute c.1708–1717. Source: Bach-Werke-Verzeichnis (BWV) catalogue, rev. 1990.',
                isMidi:         true,
                tempoScale:     2.0,    // MIDI file encodes at half speed; 2.0 restores correct tempo
            },
            {
                key:            'midi-bwv1043',
                url:            'assets/bach sinfonia 29.mid',
                title_label:    'Sinfonia No. 29 in E minor, BWV 793',
                release_number: 'BWV 793 (Three-Part Invention)',
                composer:       'Johann Sebastian Bach (1685–1750)',
                catalogue_note: 'Three-Part Invention (Sinfonia) No. 29 in E minor, BWV 793. From Clavier-Bühlein vor Wilhelm Friedemann Bach (1720) and the autograph Inventions & Sinfonias (1723). Composed as keyboard studies for Bach’s son Wilhelm Friedemann. Rendered here in soft woodwind texture for ambient play.',
                isMidi:         true,
                // volumeScale removed: flute_soft/celesta_soft profiles are already
                // very quiet. Halving again (0.5) pushed all three voices below
                // audible threshold, especially with flute_soft's 40ms attack.
            },
            {
                key:            'midi-bwv1087',
                url:            'assets/bwv1087.mid',
                title_label:    '14 Canons on the Goldberg Ground, BWV 1087',
                release_number: 'BWV 1087',
                composer:       'Johann Sebastian Bach (1685–1750)',
                catalogue_note: 'Discovered 1974 in the Anna Magdalena Bach notebook copy of the Goldberg Variations. 14 canons on the first 8 notes of the Goldberg bass (G–A–B–C–D–E–F♯–G). Autograph: Brussels Conservatoire MS II 4093. Manuscript order followed here.',
                isMidi:         true,
                trackMode:      'sequential',  // one canon at a time — correct for this work
                canonNames: [
                    'Canon simplex à 2 (Unison)',
                    'All’rovescio (Retrograde-Inversion)',
                    'Canon alla terza (At the Third)',
                    'Canon à 2 (Syncopation)',
                    'Canon per motum contrarium (Contrary Motion)',
                    'Canon à 2 (Stretto)',
                    'Canon per augmentationem (Augmentation + Inversion)',
                    'Canon à 2 per tonos (Modulating by Tones)',
                    'Canon à 4',
                    'Alio modo (Canon simplex variant)',
                    'Canon duplex à 4 (Double Canon)',
                    'Canon à 4 (Extended)',
                    'Canon triplex à 6 (Triple Canon)',
                    'Canon à 4 con variazione',
                ],
            },
            {
                key:            'midi-purcell-rondeau',
                url:            'assets/henry purcell rondeau abdelazer.mid',
                title_label:    'Rondeau — Abdelazer, or The Moor’s Revenge',
                release_number: 'Z.570/2 (Zimmermann 1963)',
                composer:       'Henry Purcell (1659–1695)',
                catalogue_note: 'Incidental music for Aphra Behn’s play Abdelazer (Dorset Garden Theatre, 1695). Rondeau is the second movement. Catalogued Z.570 in Franklin Zimmermann, Henry Purcell: A Guide to His Works (1963). Became widely known as the theme of Britten’s Young Person’s Guide to the Orchestra (1945).',
                isMidi:         true,
                tempoScale:     2.25,
            },
            {
                key:            'midi-scarlatti-k96',
                url:            'assets/scarlatti Sonata in D K.96, Allegrissimo.mid',
                title_label:    'Sonata in D major, K.96 (Allegrissimo)',
                release_number: 'K.96 / L.465 (Kirkpatrick 1953)',
                composer:       'Domenico Scarlatti (1685–1757)',
                catalogue_note: 'Catalogued K.96 in Ralph Kirkpatrick, Domenico Scarlatti (Princeton, 1953). Also known as L.465 (Longo catalogue). Written for harpsichord, probably composed in Madrid c.1738–1754.',
                isMidi:         true,
            },
            {
                key:            'midi-scarlatti-k531',
                url:            'assets/scarlatti sonata in E allegro k531.mid',
                title_label:    'Sonata in E major, K.531 (Allegro)',
                release_number: 'K.531 / L.430 (Kirkpatrick 1953)',
                composer:       'Domenico Scarlatti (1685–1757)',
                catalogue_note: 'Kirkpatrick K.531, Longo L.430. Part of the Fitzwilliam Virginal Book adjacent manuscripts. Harpsichord sonata, probably composed 1750s.',
                isMidi:         true,
            },
            {
                key:            'midi-scarlatti-k491',
                url:            'assets/scarlatti sonata in d allegro k491.mid',
                title_label:    'Sonata in D minor, K.491 (Allegro)',
                release_number: 'K.491 / L.164 (Kirkpatrick 1953)',
                composer:       'Domenico Scarlatti (1685–1757)',
                catalogue_note: 'Kirkpatrick K.491, Longo L.164. Published in the 15-volume Obras Completas (Unión Musical Española, 1954). Harpsichord sonata, probably composed 1750s.',
                isMidi:         true,
            },
        ];

        // Partition tracks — matches Clover Delve logic exactly
        this.splashMusic = this.music.filter(t => t.key === 'titlebgm' || t.key === 'hi-entry-bgm');
        this.gameMusic   = this.music.filter(t => t.key !== 'titlebgm' && t.key !== 'hi-entry-bgm');

        this.currentTrackIndex = 0;
        this.currentTrack      = null;

        // Volume — persisted to localStorage
        const saved = (() => {
            try { return JSON.parse(localStorage.getItem('chiralmirror_volumes')) || {}; }
            catch(e) { return {}; }
        })();
        this.musicVolume = saved.music !== undefined ? saved.music : 0.8;

        this.nowPlayingContainer = null;
        this._sliderContainer    = null;
    }

    saveVolumes() {
        try { localStorage.setItem('chiralmirror_volumes', JSON.stringify({ music: this.musicVolume })); }
        catch(e) {}
    }
    getMusicVol(baseVol) { return baseVol * this.musicVolume; }

    // ── Preload ───────────────────────────────────────────────────────────────
    // Call from BootScene.preload(). Skips tracks with empty url gracefully.
    preload() {
        const bootScene = this.game.scene.getScene('BootScene');
        if (!bootScene) return;
        this.music.forEach(t => {
            if (!t.url || t.isMidi) return;   // skip blank entries and MIDI (loaded on demand)
            try { bootScene.load.audio(t.key, t.url); } catch(e) {}
        });
    }

    create() {
        this.scene = this.game.scene.getScene('BootScene');
    }

    // ── Playback ──────────────────────────────────────────────────────────────
    playTrack(key) {
        if (this.currentTrack && this.currentTrack.key === key) return;
        this.stopAllMusic();
        const track = this.music.find(t => t.key === key);
        if (!track || !track.url) return;   // gracefully skip missing tracks

        if (track.isMidi) {
            const ts  = track.tempoScale  || 1.0;
            const vs  = track.volumeScale || 1.0;
            const tm  = track.trackMode   || 'merge';
            const cn  = track.canonNames  || null;
            this.currentTrack = new MidiSynth(track.key, track.url, this.getMusicVol(0.06) * vs, ts, tm, cn);
            this.currentTrack.play();
        } else {
            const isTitleMusic = track.key === 'titlebgm';
            const isHiEntry    = track.key === 'hi-entry-bgm';
            const baseVol      = isTitleMusic ? 0.09 : isHiEntry ? 0.375 : 0.06;
            try {
                this.currentTrack = this.game.sound.add(track.key, { loop: true, volume: this.getMusicVol(baseVol) });
                this.currentTrack.play();
            } catch(e) {
                // Asset not yet loaded (e.g. 403 on itch) — fail silently
                this.currentTrack = null;
            }
        }
    }

    playRandomTrack(scene) {
        if (this.gameMusic.length === 0) return;
        let newIdx;
        do { newIdx = Phaser.Math.RND.between(0, this.gameMusic.length - 1); }
        while (this.gameMusic.length > 1 && newIdx === this.currentTrackIndex);
        this.currentTrackIndex = newIdx;
        this.stopAllMusic();
        const track = this.gameMusic[this.currentTrackIndex];
        if (!track || !track.url) return;

        if (track.isMidi) {
            const ts  = track.tempoScale  || 1.0;
            const vs  = track.volumeScale || 1.0;
            const tm  = track.trackMode   || 'merge';
            const cn  = track.canonNames  || null;
            this.currentTrack = new MidiSynth(track.key, track.url, this.getMusicVol(0.06) * vs, ts, tm, cn);
            this.currentTrack.play();
        } else {
            try {
                this.currentTrack = this.game.sound.add(track.key, { loop: true, volume: this.getMusicVol(0.06) });
                this.currentTrack.play();
            } catch(e) { this.currentTrack = null; }
        }
        if (scene && scene.scene.isActive()) this.updateNowPlayingText(scene);
    }

    playCurrentTrack() {
        this.stopAllMusic();
        const track = this.gameMusic[this.currentTrackIndex];
        if (!track || !track.url) return;

        if (track.isMidi) {
            const ts  = track.tempoScale  || 1.0;
            const vs  = track.volumeScale || 1.0;
            const tm  = track.trackMode   || 'merge';
            const cn  = track.canonNames  || null;
            this.currentTrack = new MidiSynth(track.key, track.url, this.getMusicVol(0.06) * vs, ts, tm, cn);
            this.currentTrack.play();
        } else {
            try {
                this.currentTrack = this.game.sound.add(track.key, { loop: true, volume: this.getMusicVol(0.06) });
                this.currentTrack.play();
            } catch(e) { this.currentTrack = null; }
        }
        const gameScene = this.game.scene.getScene('PuzzleScene');
        if (gameScene && gameScene.scene.isActive()) this.updateNowPlayingText(gameScene);
    }

    nextTrack()     { this.currentTrackIndex = (this.currentTrackIndex + 1) % Math.max(1, this.gameMusic.length); this.playCurrentTrack(); }
    previousTrack() { this.currentTrackIndex = (this.currentTrackIndex - 1 + Math.max(1, this.gameMusic.length)) % Math.max(1, this.gameMusic.length); this.playCurrentTrack(); }

    stopAllMusic() {
        if (this.currentTrack instanceof MidiSynth) this.currentTrack.stop();
        try { this.game.sound.stopAll(); } catch(e) {}
        this.currentTrack = null;
    }

    // ── Now-Playing Display ───────────────────────────────────────────────────
    // Appearance is exactly as in Clover Delve:
    //   • Track title centred, flanked by ♪ ... ♫ glyphs that bob
    //   • "by Douglas P Stoothoff" (or composer name for MIDI) below
    //   • DPS stamp (release number) to the right of note2 — original tracks only
    //   • Streaming service buttons below author line — only for valid http URLs
    //
    // When no track is loaded OR the track has no title_label, shows a dim
    // "No Track Loaded" placeholder instead of an empty bar.

    createNowPlayingText(scene, showButtons = true) {
        this._showButtons = showButtons;
        // Do NOT pre-allocate a container here — updateNowPlayingText handles
        // the full destroy-old / create-new cycle. Pre-allocating here orphans
        // the previous container when called on repeated page navigations.
        this.updateNowPlayingText(scene);
    }

    updateNowPlayingText(scene) {
        // Guard: only destroy if the container is still alive in its scene.
        // Calling .destroy() on a container whose scene has already shut down throws.
        if (this.nowPlayingContainer) {
            try { if (this.nowPlayingContainer.active) this.nowPlayingContainer.destroy(); }
            catch(e) { /* scene already gone — ignore */ }
            this.nowPlayingContainer = null;
        }
        this.nowPlayingContainer = scene.add.container(0, 0).setScrollFactor(0).setDepth(100);

        const W    = scene.game.config.width;
        const H    = scene.game.config.height;
        const yPos = H - 118;   // sits in dedicated strip above nav bar (H-38)

        // ── Find current track info ──────────────────────────────────────────
        let trackInfo = null;
        if (this.currentTrack) {
            trackInfo = this.music.find(t => t.key === this.currentTrack.key);
        }

        // ── No track / blank title → show placeholder ────────────────────────
        if (!trackInfo || !trackInfo.title_label) {
            const placeholder = scene.add.text(W / 2, yPos, 'No Track Loaded', {
                fontFamily: NP_FONT_TITLE, fontSize: '10px', fill: NP_COLOR_DIM,
            }).setOrigin(0.5);
            const creditLine = scene.add.text(W / 2, yPos + 18, 'by Douglas P Stoothoff', {
                fontFamily: NP_FONT_AUTHOR, fontSize: '9px', fill: NP_COLOR_DIM,
            }).setOrigin(0.5);
            this.nowPlayingContainer.add([placeholder, creditLine]);
            this.nowPlayingContainer.setScrollFactor(0);
            return;
        }

        // ── For sequential-mode MIDI tracks, append canon info to title ──────
        // The MidiSynth instance stores _currentCanonName and _currentCanonNum
        // set during play() — we read them here for the NP display.
        let displayTitle = trackInfo.title_label || '';
        if (this.currentTrack instanceof MidiSynth &&
            this.currentTrack.trackMode === 'sequential' &&
            this.currentTrack._currentCanonName) {
            displayTitle = this.currentTrack._currentCanonName;
        } else if (this.currentTrack instanceof MidiSynth &&
            this.currentTrack.trackMode === 'sequential' &&
            this.currentTrack._currentCanonNum) {
            displayTitle = `Canon ${this.currentTrack._currentCanonNum} / ${this.currentTrack._totalCanons || '?'}`;
        }

        // ── Title text — auto-shrink if too wide (matches CD logic) ──────────
        let fontSize = 12;
        const titleStr = `Now Playing: ${displayTitle || trackInfo.title_label}`;
        const nowPlayingText = scene.add.text(W / 2, yPos, titleStr, {
            fontFamily: NP_FONT_TITLE, fontSize: `${fontSize}px`, fill: NP_COLOR_TITLE,
        }).setOrigin(0.5);
        while (nowPlayingText.width > W - 250 && fontSize > 6) {
            fontSize--;
            nowPlayingText.setFontSize(`${fontSize}px`);
        }

        // ── Author / credit line ──────────────────────────────────────────────
        const authorLine  = trackInfo.isMidi
            ? (trackInfo.composer || 'Traditional')
            : 'by Douglas P Stoothoff';
        const authorColor = trackInfo.isMidi ? NP_COLOR_MIDI : NP_COLOR_AUTHOR;
        const authorText  = scene.add.text(W / 2, yPos + 20, authorLine, {
            fontFamily: NP_FONT_AUTHOR, fontSize: '10px', fill: authorColor,
        }).setOrigin(0.5);

        // ── Catalogue reference line (MIDI only) ─────────────────────────────
        let catText = null;
        if (trackInfo.isMidi && trackInfo.release_number) {
            catText = scene.add.text(W / 2, yPos + 33, trackInfo.release_number, {
                fontFamily: NP_FONT_TITLE, fontSize: '8px', fill: NP_COLOR_DIM,
            }).setOrigin(0.5);
        }

        // ── Bouncing note glyphs ──────────────────────────────────────────────
        const note1 = scene.add.text(
            nowPlayingText.x - nowPlayingText.width / 2 - 20, nowPlayingText.y,
            NP_NOTE_GLYPH,
            { fontFamily: NP_FONT_TITLE, fontSize: '16px', fill: NP_COLOR_NOTE }
        ).setOrigin(0.5);
        const note2 = scene.add.text(
            nowPlayingText.x + nowPlayingText.width / 2 + 20, nowPlayingText.y,
            NP_NOTES_GLYPH,
            { fontFamily: NP_FONT_TITLE, fontSize: '16px', fill: NP_COLOR_NOTE }
        ).setOrigin(0.5);
        scene.tweens.add({
            targets: [note1, note2],
            y: nowPlayingText.y - 5,
            duration: 1000, ease: 'Sine.easeInOut', yoyo: true, repeat: -1,
        });

        const toAdd = [nowPlayingText, authorText, note1, note2];
        if (catText) toAdd.push(catText);

        // ── DPS stamp + streaming buttons (original tracks only) ─────────────
        // Suppressed on splash pages (showButtons=false) to avoid nav bar overlap
        if (!trackInfo.isMidi && this._showButtons !== false) {
            const releaseNumber = trackInfo.release_number || '';
            const stampX = note2.x + 40;

            if (releaseNumber) {
                const dpsText    = scene.add.text(stampX, note2.y - 18, 'DPS',         { fontFamily: NP_FONT_TITLE, fontSize: '8px', fill: '#ffffff' }).setOrigin(0.5);
                const relNumText = scene.add.text(stampX, note2.y - 6,  releaseNumber, { fontFamily: NP_FONT_TITLE, fontSize: '8px', fill: '#ff00ff' }).setOrigin(0.5);
                const relText    = scene.add.text(stampX, note2.y + 6,  'RELEASE',     { fontFamily: NP_FONT_TITLE, fontSize: '8px', fill: '#ffffff' }).setOrigin(0.5);
                toAdd.push(dpsText, relNumText, relText);
            }
            if (trackInfo.album) {
                const albumText = scene.add.text(stampX, note2.y + 18, trackInfo.album, {
                    fontFamily: NP_FONT_TITLE, fontSize: '7px', fill: NP_COLOR_MIDI,
                }).setOrigin(0.5);
                toAdd.push(albumText);
            }

            // Streaming service buttons — only render when URL is a real https:// link
            const services = [
                { name: 'Spotify',    url: trackInfo.spotify,    color: 0x1DB954 },
                { name: 'Apple',      url: trackInfo.apple,      color: 0xFC3C44 },
                { name: 'SoundCloud', url: trackInfo.soundcloud, color: 0xFF5500 },
                { name: 'Tidal',      url: trackInfo.tidal,      color: 0x333333 },
                { name: 'Amazon',     url: trackInfo.amazon,     color: 0xFF9900 },
            ].filter(s => s.url && typeof s.url === 'string' && s.url.startsWith('http'));

            if (services.length > 0) {
                const buttonW = 120, buttonH = 30, buttonGap = 20;
                const totalW  = services.length * buttonW + (services.length - 1) * buttonGap;
                let btnX      = W / 2 - totalW / 2;
                const btnY    = authorText.y + 40;
                services.forEach(service => {
                    const bg = scene.add.rectangle(btnX + buttonW / 2, btnY, buttonW, buttonH, service.color)
                        .setStrokeStyle(2, 0xffffff)
                        .setInteractive({ useHandCursor: true });
                    const txt = scene.add.text(btnX + buttonW / 2, btnY, service.name, {
                        fontFamily: NP_FONT_TITLE, fontSize: '10px', fill: '#ffffff',
                    }).setOrigin(0.5);
                    bg.on('pointerdown', () => window.open(service.url, '_blank'));
                    this.nowPlayingContainer.add([bg, txt]);
                    btnX += buttonW + buttonGap;
                });
            }
        }

        this.nowPlayingContainer.add(toAdd);
        this.nowPlayingContainer.setScrollFactor(0);
    }

    // ── Volume Slider ─────────────────────────────────────────────────────────
    // Single music-volume slider, positioned above the now-playing bar.
    // Exact visual match to Clover Delve's slider style.
    createVolumeSlider(scene) {
        if (this._sliderContainer && this._sliderContainer.scene === scene) return;
        if (this._sliderContainer) { this._sliderContainer.destroy(); this._sliderContainer = null; }

        const W      = scene.game.config.width;
        const H      = scene.game.config.height;
        const baseY  = H - 148;  // sits just above the NP strip
        const sliderW = 80, sliderH = 6, knobW = 8;
        const labelStyle = { fontFamily: NP_FONT_TITLE, fontSize: '7px', fill: NP_COLOR_DIM };
        const valStyle   = { fontFamily: NP_FONT_TITLE, fontSize: '7px', fill: '#00e676' };

        const items = [];
        const lx = W / 2 - 80, ly = baseY;
        const trackX = lx + 56;

        const lbl = scene.add.text(lx, ly, NP_NOTE_GLYPH + ' MUS', labelStyle).setOrigin(0, 0.5).setScrollFactor(0);
        const trackBg   = scene.add.rectangle(trackX + sliderW / 2, ly, sliderW, sliderH, 0x333333).setOrigin(0.5).setScrollFactor(0);
        const trackFill = scene.add.rectangle(trackX, ly, sliderW * this.musicVolume, sliderH, 0x00aa44).setOrigin(0, 0.5).setScrollFactor(0);
        const knob      = scene.add.rectangle(trackX + sliderW * this.musicVolume, ly, knobW, sliderH + 6, 0x00ff66)
            .setOrigin(0.5).setInteractive({ useHandCursor: true, draggable: true }).setScrollFactor(0);
        const valText   = scene.add.text(trackX + sliderW + 6, ly, Math.round(this.musicVolume * 100) + '%', valStyle).setOrigin(0, 0.5).setScrollFactor(0);

        items.push(lbl, trackBg, trackFill, knob, valText);

        const updateVisuals = (v) => {
            v = Math.max(0, Math.min(1, v));
            trackFill.width = sliderW * v;
            knob.x = trackX + sliderW * v;
            valText.setText(Math.round(v * 100) + '%');
        };

        scene.input.setDraggable(knob);
        knob.on('drag', (pointer, dragX) => {
            const v = Math.max(0, Math.min(1, (dragX - trackX) / sliderW));
            this.musicVolume = v;
            updateVisuals(v);
            this.saveVolumes();
            if (this.currentTrack) {
                if (this.currentTrack instanceof MidiSynth) {
                    this.currentTrack.setVolume(this.getMusicVol(0.06));
                } else if (this.currentTrack.setVolume) {
                    const tk = this.music.find(t => t.key === this.currentTrack.key);
                    const base = tk && tk.key === 'hi-entry-bgm' ? 0.375 : tk && tk.key === 'titlebgm' ? 0.09 : 0.06;
                    this.currentTrack.setVolume(this.getMusicVol(base));
                }
            }
        });
        trackBg.setInteractive({ useHandCursor: true });
        trackBg.on('pointerdown', (pointer) => {
            const v = Math.max(0, Math.min(1, (pointer.x - trackX) / sliderW));
            this.musicVolume = v;
            updateVisuals(v);
            this.saveVolumes();
        });

        this._sliderScene     = scene;
        this._sliderContainer = { scene, destroy: () => items.forEach(i => { if (i && i.active) i.destroy(); }) };
    }

    destroyVolumeSlider() {
        if (this._sliderContainer) { this._sliderContainer.destroy(); this._sliderContainer = null; }
    }
}
