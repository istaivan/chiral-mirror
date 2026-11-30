// live/music/MusicSystem.js — Chiral Mirror: Noether's Logic (v3.00)
// Rider-of-the-Nine-Planes Spec Music Display + 32 Douglas P. Stoothoff pure-instrumental
// tracks (.opus desktop / .ogg web / .mp3 fallback) + 7 Baroque Counterpoint MIDIs (39 total)
// + Built-in WebAudio Lab SFX Synthesizer.

import { formatGreekRemaster } from '../roman.js';

const MIDI_CHANNEL_PALETTES = {
  'midi-bwv1000':         ['harp_irish', 'flute_soft', 'celesta_soft'],
  'midi-bwv1043':         ['flute_soft', 'celesta_soft', 'strings_soft'],
  'midi-bwv1087':         ['piano_erard'],
  'midi-purcell-rondeau': ['piano_erard', 'flute_soft', 'celesta_soft'],
  'midi-scarlatti-k96':   ['piano_erard', 'flute_soft', 'celesta_soft'],
  'midi-scarlatti-k531':  ['piano_erard', 'flute_soft', 'celesta_soft'],
  'midi-scarlatti-k491':  ['piano_erard', 'flute_soft', 'celesta_soft'],
};

export class MidiSynth {
  static parseVarLen(buf, pos) {
    let val = 0, b;
    do { b = buf[pos++]; val = (val << 7) | (b & 0x7f); } while (b & 0x80);
    return { val, pos };
  }

  static parseMidi(buf) {
    const u8 = new Uint8Array(buf);
    const u16 = (p) => (u8[p] << 8) | u8[p + 1];
    const u32 = (p) => ((u8[p] << 24) | (u8[p + 1] << 16) | (u8[p + 2] << 8) | u8[p + 3]) >>> 0;
    if (u32(0) !== 0x4d546864) return null;
    const format = u16(8), numTracks = u16(10), division = u16(12);
    const tracks = [];
    let pos = 14;
    for (let t = 0; t < numTracks; t++) {
      if (pos + 8 > u8.length || u32(pos) !== 0x4d54726b) break;
      const len = u32(pos + 4);
      pos += 8;
      const events = [];
      let absTime = 0, runStatus = 0;
      const end = Math.min(u8.length, pos + len);
      while (pos < end) {
        const dt = MidiSynth.parseVarLen(u8, pos);
        pos = dt.pos; absTime += dt.val;
        let st = u8[pos];
        if (st & 0x80) { runStatus = st; pos++; } else { st = runStatus; }
        const type = st & 0xf0, ch = st & 0x0f;
        if (type === 0x80 || type === 0x90) {
          const note = u8[pos++], vel = u8[pos++];
          events.push({ time: absTime, type: (type === 0x90 && vel > 0) ? 'noteOn' : 'noteOff', ch, note, vel });
        } else if (type === 0xa0 || type === 0xb0 || type === 0xe0) { pos += 2; }
        else if (type === 0xc0 || type === 0xd0) { pos += 1; }
        else if (st === 0xff) {
          const meta = u8[pos++];
          const ml = MidiSynth.parseVarLen(u8, pos);
          pos = ml.pos;
          if (meta === 0x51 && pos + 2 < u8.length) {
            events.push({ time: absTime, type: 'tempo', uspb: (u8[pos] << 16) | (u8[pos + 1] << 8) | u8[pos + 2] });
          }
          pos += ml.val;
        } else if (st === 0xf0 || st === 0xf7) {
          const sl = MidiSynth.parseVarLen(u8, pos);
          pos = sl.pos + sl.val;
        } else { pos++; }
      }
      tracks.push(events);
      pos = end;
    }
    return { format, division, tracks };
  }

  static midiFreq(note) { return 440 * Math.pow(2, (note - 69) / 12); }
  static _canonCursors = {};

  constructor(key, url, volume = 0.06, tempoScale = 1.0, trackMode = 'merge', canonNames = null) {
    this.key = key; this.url = url; this.volume = volume;
    this.tempoScale = tempoScale; this.trackMode = trackMode; this.canonNames = canonNames;
    this.palette = MIDI_CHANNEL_PALETTES[key] || ['piano_erard'];
    this._canonIdx = MidiSynth._canonCursors[key] || 0;
    this._ctx = null; this._timers = []; this._active = false; this._gainMaster = null;
  }

  _makeOsc(freq, profile, vel, ch, t, ctx, dest) {
    if (ch === 9) return null;
    const gain = ctx.createGain();
    gain.connect(dest);
    const vs = vel / 127;
    const osc = ctx.createOscillator();
    osc.type = profile === 'harp_irish' ? 'sawtooth' : (profile === 'flute_soft' || profile === 'strings_soft' ? 'sine' : 'triangle');
    osc.frequency.value = freq;
    if (profile === 'harp_irish') {
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass'; bp.frequency.value = freq * 1.5; bp.Q.value = 1.8;
      osc.connect(bp); bp.connect(gain);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(Math.max(0.0002, this.volume * vs * 0.38), t + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 2.8);
      osc.start(t); osc.stop(t + 2.9);
      return null;
    }
    osc.connect(gain);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(Math.max(0.0002, this.volume * vs * 0.28), t + 0.014);
    gain.gain.setTargetAtTime(Math.max(0.0001, this.volume * vs * 0.16), t + 0.014, 0.12);
    osc.start(t);
    return { gain, oscs: [osc] };
  }

  _releaseNote(obj, t) {
    if (!obj) return;
    obj.gain.gain.cancelScheduledValues(t);
    obj.gain.gain.setTargetAtTime(0.0001, t, 0.1);
    obj.oscs.forEach((o) => { try { o.stop(t + 0.45); } catch (_) {} });
  }

  play() {
    if (this._active) return;
    this._active = true;
    fetch(this.url).then((r) => r.arrayBuffer()).then((buf) => {
      if (!this._active) return;
      const parsed = MidiSynth.parseMidi(buf);
      if (!parsed) return;
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      this._ctx = new Ctx();
      const master = this._ctx.createGain();
      master.gain.value = 1.0;
      master.connect(this._ctx.destination);
      this._gainMaster = master;

      const allEvents = [];
      let tempo = 500000;
      parsed.tracks.forEach((tr) => tr.forEach((ev) => { if (ev.type === 'tempo') tempo = ev.uspb; }));
      if (this.trackMode === 'sequential') {
        const nt = parsed.tracks.filter((tr) => tr.some((e) => e.type === 'noteOn'));
        if (nt.length) {
          const idx = this._canonIdx % nt.length;
          this._canonIdx = (idx + 1) % nt.length;
          MidiSynth._canonCursors[this.key] = this._canonIdx;
          this._currentCanonName = this.canonNames ? this.canonNames[idx] : null;
          nt[idx].forEach((e) => { if (e.type !== 'tempo') allEvents.push(e); });
        }
      } else {
        parsed.tracks.forEach((tr) => tr.forEach((e) => { if (e.type !== 'tempo') allEvents.push(e); }));
      }
      allEvents.sort((a, b) => a.time - b.time);
      const tickSec = (tempo / 1e6 / parsed.division) / this.tempoScale;
      const now = this._ctx.currentTime + 0.25;
      const active = {};
      allEvents.forEach((ev) => {
        const t = now + ev.time * tickSec;
        if (ev.type === 'noteOn') {
          const prof = this.palette[ev.ch % this.palette.length];
          const obj = this._makeOsc(MidiSynth.midiFreq(ev.note), prof, ev.vel, ev.ch, t, this._ctx, master);
          if (obj) active[`${ev.ch}_${ev.note}`] = obj;
        } else if (ev.type === 'noteOff') {
          const k = `${ev.ch}_${ev.note}`;
          if (active[k]) { this._releaseNote(active[k], t); delete active[k]; }
        }
      });
      const lastTick = allEvents.length ? allEvents[allEvents.length - 1].time : 0;
      const tid = setTimeout(() => { if (this._active) { this.stop(); this.play(); } }, Math.max(2500, (lastTick * tickSec + 2.5) * 1000));
      this._timers.push(tid);
    }).catch(() => {});
  }

  stop() {
    this._active = false;
    this._timers.forEach((t) => clearTimeout(t));
    this._timers = [];
    if (this._ctx) { try { this._ctx.close(); } catch (_) {} this._ctx = null; }
  }

  setVolume(v) {
    this.volume = v;
    if (this._gainMaster && this._ctx) {
      this._gainMaster.gain.setTargetAtTime(Math.max(0, v / 0.06), this._ctx.currentTime, 0.04);
    }
  }
}

export const MUSIC_DB = [
  {"key": "titlebgm", "url": "assets/music/titlebgm.mp3", "serial": "1112", "remaster": "", "release_no": 543, "release_number": "DXLIII", "title_label": "Lab-Born Vengeance", "album": "Kantakainen", "spotify": "https://open.spotify.com/track/78KUxMpsn2tdsMVk3UUf5A", "soundcloud": "https://soundcloud.com/doug-stoothoff/lab-born-vengeance", "tidal": "http://www.tidal.com/track/508282022", "amazon": "https://music.amazon.com/tracks/B0GRTQ7NZ7/?ref=dm_ff_amazonmusic_3p", "apple": "https://geo.music.apple.com/us/album/lab-born-vengeance/1883628601?i=1883628602&app=music&ls=1"},
  {"key": "hi-entry-bgm", "url": "assets/music/hi-entry-bgm.mp3", "serial": "1089", "remaster": "", "release_no": 520, "release_number": "DXX", "title_label": "Procession Of The Luminaries", "album": "Milostivъ / Milostivŭ", "spotify": "https://open.spotify.com/track/3So9yqTyhftNXjTxUQM2Dz", "soundcloud": "https://soundcloud.com/doug-stoothoff/mirror-fall-ost-04-procession-of-the-luminaries", "tidal": "http://www.tidal.com/track/492595000", "amazon": "https://music.amazon.com/tracks/B0GJZYDPZJ/?ref=dm_ff_amazonmusic_3p", "apple": "https://geo.music.apple.com/us/album/mirror-fall-official-original-soundtrack-04-procession/1871886164?i=1871886165&app=music&ls=1"},
  {"key": "bgm01", "url": "assets/music/bgm01.mp3", "serial": "1103", "remaster": "", "release_no": 534, "release_number": "DXXXIV", "title_label": "Mermaid With Elk", "album": "Kantakainen", "spotify": "https://open.spotify.com/track/0OMAiIgGbmiUIoJznYLL1e", "soundcloud": "https://soundcloud.com/doug-stoothoff/mermaid-with-elk", "tidal": "http://www.tidal.com/track/499313521", "amazon": "https://music.amazon.com/tracks/B0GT2BFMSF/?ref=dm_ff_amazonmusic_3p", "apple": "https://geo.music.apple.com/us/album/mermaid-with-elk/1886458120?i=1886458122&app=music&ls=1"},
  {"key": "bgm02", "url": "assets/music/bgm02.mp3", "serial": "0799", "remaster": "A", "release_no": 228, "release_number": "CCXXVIII", "title_label": "See, But I'm Harmless! (Very Slight Alpha)", "album": "Strastьnъ / Strastĭnŭ", "spotify": "https://open.spotify.com/track/5YlDf4tBVmbRMN9WovxwF0", "soundcloud": "https://soundcloud.com/doug-stoothoff/see-but-im-harmless-very-slight-alpha", "tidal": "http://www.tidal.com/track/483871211", "amazon": "https://www.amazon.com/dp/B0GBH43XBJ?linkCode=osi&th=1&psc=1", "apple": "https://geo.music.apple.com/us/album/see-but-im-harmless-very-slight-alpha/1863241536?i=1863241537&app=music&ls=1"},
  {"key": "bgm03", "url": "assets/music/bgm03.mp3", "serial": "0810", "remaster": "A", "release_no": 239, "release_number": "CCXXXIX", "title_label": "Platypus (Alpha Remaster)", "album": "Strastьnъ / Strastĭnŭ", "spotify": "https://open.spotify.com/track/1436NwAXQFPXIxIL6Za1E3", "soundcloud": "https://soundcloud.com/doug-stoothoff/platypus-alpha-remaster", "tidal": "http://www.tidal.com/track/483871684", "amazon": "https://www.amazon.com/dp/B0GBFNB871?linkCode=osi&th=1&psc=1", "apple": "https://geo.music.apple.com/us/album/platypus-alpha-remaster/1863247843?i=1863247844&app=music&ls=1"},
  {"key": "bgm04", "url": "assets/music/bgm04.mp3", "serial": "0961", "remaster": "", "release_no": 391, "release_number": "CCCXCI", "title_label": "Halcyon Serenity", "album": "SamāššEšrā", "spotify": "https://open.spotify.com/track/28SBb88auGLqAlPyGvnDAg", "soundcloud": "https://soundcloud.com/doug-stoothoff/palimpsest-of-fallen-hegemony-02-halcyon-serenity", "tidal": "http://www.tidal.com/track/422826732", "amazon": "https://music.amazon.com/albums/B0DZVZVB6T/?trackAsin=B0DZVZ39YF&do=play&ref=dm_ff_amazonmusic.3p", "apple": "https://geo.music.apple.com/us/album/palimpsest-of-fallen-hegemony-halcyon-serenity/1805368293?i=1805368296&app=music&ls=1"},
  {"key": "bgm05", "url": "assets/music/bgm05.mp3", "serial": "0969", "remaster": "", "release_no": 399, "release_number": "CCCXCIX", "title_label": "Where Has The Rhumb Gone?", "album": "SamāššEšrā", "spotify": "https://open.spotify.com/track/17MKNqGjUTncJCqjNQ8jNj", "soundcloud": "https://soundcloud.com/doug-stoothoff/where-has-the-rhumb-gone-submission-for-wncj-11-hosted-by-emscottish-for-itchio", "tidal": "http://www.tidal.com/track/426987374", "amazon": "https://music.amazon.com/albums/B0F2Z9SWLG/?trackAsin=B0F2ZBTVMB&do=play&ref=dm_ff_amazonmusic.3p", "apple": "https://geo.music.apple.com/us/album/where-has-the-rhumb-gone-submission-for-wncj-11/1805368293?i=1805368304&app=music&ls=1"},
  {"key": "bgm06", "url": "assets/music/bgm06.mp3", "serial": "0959", "remaster": "", "release_no": 389, "release_number": "CCCLXXXIX", "title_label": "Octadic Rumpus Scherzo", "album": "SamāššEšrā", "spotify": "https://open.spotify.com/track/3HJwvVG8Kmu06BRszZ2tDd", "soundcloud": "https://soundcloud.com/doug-stoothoff/octadic-rumpus-scherzo", "tidal": "http://www.tidal.com/track/422379200", "amazon": "https://www.amazon.com/dp/B0DZLXLSVM?linkCode=osi&th=1&psc=1", "apple": "https://geo.music.apple.com/us/album/octadic-rumpus-scherzo-submission-for-weekly-note-composing/1805368293?i=1805368294&app=music&ls=1"},
  {"key": "bgm07", "url": "assets/music/bgm07.mp3", "serial": "1030", "remaster": "", "release_no": 460, "release_number": "CDLX", "title_label": "Squall's Serenade", "album": "Směrěnъ", "spotify": "https://open.spotify.com/track/0BkZTIglJcxD6m2Cki6Hlp", "soundcloud": "https://soundcloud.com/doug-stoothoff/age-treachery-squalls-serenade", "tidal": "http://www.tidal.com/track/464694592", "amazon": "https://www.amazon.com/dp/B0FQ3YF8VQ?linkCode=osi&th=1&psc=1", "apple": "https://geo.music.apple.com/us/album/age-treachery-squalls-serenade/1838470366?i=1838470367&app=music&ls=1"},
  {"key": "bgm08", "url": "assets/music/bgm08.mp3", "serial": "1031", "remaster": "", "release_no": 461, "release_number": "CDLXI", "title_label": "Footprints In The Fog", "album": "Směrěnъ", "spotify": "https://open.spotify.com/track/4MsxUIOn0yx8jxzzRg5Gev", "soundcloud": "https://soundcloud.com/doug-stoothoff/age-treachery-footprints-in-the-fog", "tidal": "http://www.tidal.com/track/459119992", "amazon": "https://www.amazon.com/dp/B0FQ3WGZ83?linkCode=osi&th=1&psc=1", "apple": "https://geo.music.apple.com/us/album/age-treachery-footprints-in-the-fog/1838590666?i=1838590669&app=music&ls=1"},
  {"key": "bgm09", "url": "assets/music/bgm09.mp3", "serial": "1039", "remaster": "", "release_no": 469, "release_number": "CDLXIX", "title_label": "The Frother You Are From Me, The More Ristretto I Get", "album": "Směrěnъ", "spotify": "https://open.spotify.com/track/5ZLZlP1oh0ID2W1NhDCo07", "soundcloud": "https://soundcloud.com/doug-stoothoff/the-frother-you-are-from-me-the-more-ristretto-i-get", "tidal": "http://www.tidal.com/track/463304272", "amazon": "https://www.amazon.com/dp/B0FSX3PWM7?linkCode=osi&th=1&psc=1", "apple": "https://geo.music.apple.com/us/album/the-frother-you-are-from-me-the-more-ristretto-i-get/1842733422?i=1842733423&app=music&ls=1"},
  {"key": "bgm10", "url": "assets/music/bgm10.mp3", "serial": "0699", "remaster": "", "release_no": 128, "release_number": "CXXVIII", "title_label": "Double Tall Hazelnut Breve", "album": "Hepta", "spotify": "https://open.spotify.com/track/6CCjepjD9OEk5mxbVsGOsJ", "soundcloud": "https://soundcloud.com/doug-stoothoff/double-tall-hazelnut-breve", "tidal": "http://www.tidal.com/track/316673308", "amazon": "https://www.amazon.com/dp/B0CJ6VX3TP?linkCode=osi&th=1&psc=1", "apple": "https://geo.music.apple.com/us/album/double-tall-hazelnut-breve/1707678215?i=1707678216&app=music&ls=1"},
  {"key": "bgm11", "url": "assets/music/bgm11.mp3", "serial": "0787", "remaster": "", "release_no": 216, "release_number": "CCXVI", "title_label": "All Deeds By Whomsoever Done", "album": "TreDeka", "spotify": "https://open.spotify.com/track/1iYWtX7lRF1wtPBNks6JlF", "soundcloud": "https://soundcloud.com/doug-stoothoff/all-deeds-by-whomsoever-done", "tidal": "http://www.tidal.com/track/339396115", "amazon": "", "apple": "https://geo.music.apple.com/us/album/all-deeds-by-whomsoever-done/1723773260?i=1723773261&app=music&ls=1"},
  {"key": "bgm12", "url": "assets/music/bgm12.mp3", "serial": "0960", "remaster": "", "release_no": 390, "release_number": "CCCXC", "title_label": "Zephyr Dawn", "album": "SamāššEšrā", "spotify": "https://open.spotify.com/track/7ow4V3QfKM1tFDcTtbRDEw", "soundcloud": "https://soundcloud.com/doug-stoothoff/palimpsest-of-fallen-hegemony-01-zephyr-dawn", "tidal": "http://www.tidal.com/track/422820494", "amazon": "https://www.amazon.com/dp/B0DZVYC9VS?linkCode=osi&th=1&psc=1", "apple": "https://geo.music.apple.com/us/album/palimpsest-of-fallen-hegemony-01-zephyr-dawn/1875657429?i=1875657430&app=music&ls=1"},
  {"key": "bgm13", "url": "assets/music/bgm13.mp3", "serial": "0962", "remaster": "", "release_no": 392, "release_number": "CCCXCII", "title_label": "Zenith Of Opulence", "album": "SamāššEšrā", "spotify": "https://open.spotify.com/track/3IFNdRUpvivg7kxBkxlgq7", "soundcloud": "https://soundcloud.com/doug-stoothoff/palimpsest-of-fallen-hegemony-03-zenith-of-opulence", "tidal": "http://www.tidal.com/track/422826730", "amazon": "https://www.amazon.com/dp/B0DZW1F8CM?linkCode=osi&th=1&psc=1", "apple": "https://geo.music.apple.com/us/album/palimpsest-of-fallen-hegemony-zenith-of/1805368293?i=1805368297&app=music&ls=1"},
  {"key": "bgm14", "url": "assets/music/bgm14.mp3", "serial": "0963", "remaster": "", "release_no": 393, "release_number": "CCCXCIII", "title_label": "Vortex Dirge", "album": "SamāššEšrā", "spotify": "https://open.spotify.com/track/1ShUWFPmuqlXr9VxR9oI7V", "soundcloud": "https://soundcloud.com/doug-stoothoff/palimpsest-of-fallen-hegemony-04-vortex-dirge", "tidal": "http://www.tidal.com/track/427057790", "amazon": "https://www.amazon.com/dp/B0DZVZRLV1?linkCode=osi&th=1&psc=1", "apple": "https://geo.music.apple.com/us/album/palimpsest-of-fallen-hegemony-vortex-dirge/1801083491?i=1801083492&app=music&ls=1"},
  {"key": "bgm15", "url": "assets/music/bgm15.mp3", "serial": "0964", "remaster": "", "release_no": 394, "release_number": "CCCXCIV", "title_label": "Reliquary Void", "album": "SamāššEšrā", "spotify": "https://open.spotify.com/track/6Adyrse47Bor9NWt85ejAt", "soundcloud": "https://soundcloud.com/doug-stoothoff/palimpsest-of-fallen-hegemony-05-reliquary-void", "tidal": "http://www.tidal.com/track/422826728", "amazon": "https://www.amazon.com/dp/B0DZW1SMJQ?linkCode=osi&th=1&psc=1", "apple": "https://geo.music.apple.com/us/album/palimpsest-of-fallen-hegemony-reliquary-void/1801061741?i=1801061742&app=music&ls=1"},
  {"key": "bgm16", "url": "assets/music/bgm16.mp3", "serial": "0949", "remaster": "", "release_no": 379, "release_number": "CCCLXXIX", "title_label": "The Crystal Castle", "album": "SebēšEšrā", "spotify": "https://open.spotify.com/track/7IF6p3Ct3fWG7J9BcTIynU", "soundcloud": "https://soundcloud.com/doug-stoothoff/exedexes1-wncj4-crystal-castle-v2", "tidal": "http://www.tidal.com/track/416399865", "amazon": "https://www.amazon.com/dp/B0DWDY4SQT?linkCode=osi&th=1&psc=1", "apple": "https://geo.music.apple.com/us/album/the-crystal-castle-submission-for-weekly-note/1795462300?i=1795462301&app=music&ls=1"},
  {"key": "bgm17", "url": "assets/music/bgm17.mp3", "serial": "0937", "remaster": "", "release_no": 367, "release_number": "CCCLXVII", "title_label": "Umbral Solstice", "album": "Ḫamišešrā", "spotify": "https://open.spotify.com/track/3f84GQdqYUyA9NffIkZL7n", "soundcloud": "https://soundcloud.com/doug-stoothoff/umbral-solstice", "tidal": "http://www.tidal.com/track/408783699", "amazon": "https://www.amazon.com/dp/B0DS1461CF?linkCode=osi&th=1&psc=1", "apple": "https://geo.music.apple.com/us/album/umbral-solstice/1788539625?i=1788539627&app=music&ls=1"},
  {"key": "bgm18", "url": "assets/music/bgm18.mp3", "serial": "0970", "remaster": "", "release_no": 400, "release_number": "CD", "title_label": "Kaleidoscopic Revelry Riff", "album": "Tišēešrā", "spotify": "https://open.spotify.com/track/4cEOk3hCgMe5Ak4qaF5pjT", "soundcloud": "https://soundcloud.com/doug-stoothoff/kaleidoscopic-revelry-riff", "tidal": "http://www.tidal.com/track/427652687", "amazon": "https://music.amazon.com/albums/B0F3CD1FSC/?trackAsin=B0F3C2LDKD&do=play&ref=dm_ff_amazonmusic.3p", "apple": "https://geo.music.apple.com/us/album/kaleidoscopic-revelry-riff-submission-for-broken-telephone/1806023425?i=1806023426&app=music&ls=1"},
  {"key": "bgm19", "url": "assets/music/bgm19.mp3", "serial": "0972", "remaster": "", "release_no": 402, "release_number": "CDII", "title_label": "Neon Brick Scream", "album": "Tišēešrā", "spotify": "https://open.spotify.com/track/0GZ8gmL9DK6n4CtkfWCiic", "soundcloud": "https://soundcloud.com/doug-stoothoff/neon-brick-scream-submission-for-wncj-13-hosted-by-emscottish-for-itchio-april-2025", "tidal": "http://www.tidal.com/track/429670749", "amazon": "https://www.amazon.com/dp/B0F4MGVH88?linkCode=osi&th=1&psc=1", "apple": "https://geo.music.apple.com/us/album/neon-brick-scream-submission-for-wncj-13-hosted-by/1808137269?i=1808137270&app=music&ls=1"},
  {"key": "bgm20", "url": "assets/music/bgm20.mp3", "serial": "0918", "remaster": "", "release_no": 348, "release_number": "CCCXLVIII", "title_label": "Spindrift", "album": "ŠalāšEšrā", "spotify": "https://open.spotify.com/track/6FFjG41WTyRgO4S8WKsY3c", "soundcloud": "https://soundcloud.com/doug-stoothoff/spindrift-first-bhsa-music-jam-hosted-by-skittobhsa-for-itchio", "tidal": "http://www.tidal.com/track/395160704", "amazon": "https://www.amazon.com/dp/B0DKPC1XC6?linkCode=osi&th=1&psc=1", "apple": "https://geo.music.apple.com/us/album/spindrift-first-bhsa-music-jam-hosted-by-skitto-bhsa/1775876973?i=1775876974&app=music&ls=1"},
  {"key": "bgm21", "url": "assets/music/bgm21.mp3", "serial": "0919", "remaster": "", "release_no": 349, "release_number": "CCCXLIX", "title_label": "A Fragmentary Modicum Of Sense", "album": "ŠalāšEšrā", "spotify": "https://open.spotify.com/track/2hrJk4Ctnc667hT6bRmj9E", "soundcloud": "https://soundcloud.com/doug-stoothoff/a-fragmentary-modicum-of-sense", "tidal": "http://www.tidal.com/track/395312653", "amazon": "https://www.amazon.com/dp/B0DKSRHJ18?linkCode=osi&th=1&psc=1", "apple": "https://geo.music.apple.com/us/album/a-fragmentary-modicum-of-sense/1776078168?i=1776078472&app=music&ls=1"},
  {"key": "bgm22", "url": "assets/music/bgm22.mp3", "serial": "0930", "remaster": "", "release_no": 360, "release_number": "CCCLX", "title_label": "Erudite Rodent", "album": "ErbEšrā", "spotify": "https://open.spotify.com/track/20RcOM4GmgGkGpQCpmDPC0", "soundcloud": "https://soundcloud.com/doug-stoothoff/erudite-rodent", "tidal": "http://www.tidal.com/track/402878049", "amazon": "https://www.amazon.com/dp/B0DPCM9K1N?linkCode=osi&th=1&psc=1", "apple": "https://geo.music.apple.com/us/album/erudite-rodent/1782876771?i=1782876772&app=music&ls=1"},
  {"key": "bgm23", "url": "assets/music/bgm23.mp3", "serial": "0945", "remaster": "", "release_no": 375, "release_number": "CCCLXXV", "title_label": "I, The Critiquing Hero, Have Read A Paper", "album": "ŠeššEšrā", "spotify": "https://open.spotify.com/track/1I1ZMiN8uGliHXKA4l2CsU", "soundcloud": "https://soundcloud.com/doug-stoothoff/i-crit-l", "tidal": "http://www.tidal.com/track/415679960", "amazon": "https://www.amazon.com/dp/B0DVBKD6HS?linkCode=osi&th=1&psc=1", "apple": "https://geo.music.apple.com/us/album/i-the-critiquing-hero-have-read-a-paper/1793568699?i=1793568700&app=music&ls=1"},
  {"key": "bgm24", "url": "assets/music/bgm24.mp3", "serial": "0955", "remaster": "", "release_no": 385, "release_number": "CCCLXXXV", "title_label": "Embers Of A Broken Dawn", "album": "SebēšEšrā", "spotify": "https://open.spotify.com/track/52elYdwFhUNzepdT8ftYec", "soundcloud": "https://soundcloud.com/doug-stoothoff/embers-of-a-broken-dawn", "tidal": "http://www.tidal.com/track/419159408", "amazon": "https://www.amazon.com/dp/B0DXV5MS4V?linkCode=osi&th=1&psc=1", "apple": "https://geo.music.apple.com/us/album/embers-of-a-broken-dawn/1798014245?i=1798014246&app=music&ls=1"},
  {"key": "bgm25", "url": "assets/music/bgm25.mp3", "serial": "0957", "remaster": "", "release_no": 387, "release_number": "CCCLXXXVII", "title_label": "Gentle Dragon", "album": "Broken Telephone II", "spotify": "https://open.spotify.com/track/7rqYlDUtFb6bg7bvKCNxuD", "soundcloud": "https://soundcloud.com/doug-stoothoff/gentle-dragon-submission-for-broken-telephone-2-jam-hosted-by-cjee246-for-itchio-february-2025", "tidal": "http://www.tidal.com/track/420388837", "amazon": "https://www.amazon.com/dp/B0DYJHBB7H?linkCode=osi&th=1&psc=1", "apple": "https://geo.music.apple.com/us/album/gentle-dragon-submission-for-broken-telephone-2-jam/1799930443?i=1799930791&app=music&ls=1"},
  {"key": "bgm26", "url": "assets/music/bgm26.mp3", "serial": "0967", "remaster": "", "release_no": 397, "release_number": "CCCXCVII", "title_label": "Copsean Murmur Shade", "album": "SamāššEšrā", "spotify": "https://open.spotify.com/track/7ClZCpi6SS7h2pevmHlfqA", "soundcloud": "https://soundcloud.com/doug-stoothoff/copsean-murmur-shade-plasmator-games-music-composer-jam-1", "tidal": "http://www.tidal.com/track/427057794", "amazon": "https://www.amazon.com/dp/B0F21KLZXQ?linkCode=osi&th=1&psc=1", "apple": "https://geo.music.apple.com/us/album/copsean-murmur-shade-sub-for-music-composer-jam-1-hosted/1803333372?i=1803333373&app=music&ls=1"},
  {"key": "bgm27", "url": "assets/music/bgm27.mp3", "serial": "0996", "remaster": "", "release_no": 426, "release_number": "CDXXVI", "title_label": "Barozek Trains Under Krodar", "album": "Věrьnъ", "spotify": "https://open.spotify.com/track/2JHAnK9hSzPH4QwbMb3yP2", "soundcloud": "https://soundcloud.com/doug-stoothoff/tale-of-edgar-and-barozek-barozek-trains-under-krodar-thunderhammer-extended", "tidal": "http://www.tidal.com/track/445277331", "amazon": "https://www.amazon.com/dp/B0FDW3LD6D?linkCode=osi&th=1&psc=1", "apple": "https://geo.music.apple.com/us/album/tale-of-edgar-and-barozek-barozek-trains-under/1821948240?i=1821948248&app=music&ls=1"},
  {"key": "bgm28", "url": "assets/music/bgm28.mp3", "serial": "0998", "remaster": "", "release_no": 428, "release_number": "CDXXVIII", "title_label": "Rendezvous At Carcosa", "album": "Věrьnъ", "spotify": "https://open.spotify.com/track/2cB3COnEMrSgvlkZBHA0Yy", "soundcloud": "https://soundcloud.com/doug-stoothoff/tale-of-edgar-and-barozek-rendezvous-at-carinas-showdown-at-herbalist-isle", "tidal": "http://www.tidal.com/track/443299568", "amazon": "https://www.amazon.com/dp/B0FDWNFHW8?linkCode=osi&th=1&psc=1", "apple": "https://geo.music.apple.com/us/album/tale-of-edgar-and-barozek-rendezvous-at-carinas/1821948240?i=1821948250&app=music&ls=1"},
  {"key": "bgm29", "url": "assets/music/bgm29.mp3", "serial": "1002", "remaster": "", "release_no": 432, "release_number": "CDXXXII", "title_label": "Fluxwobble's Hidden Chute", "album": "Blagъ", "spotify": "https://open.spotify.com/track/0uRhc7NkFm6JJEIO7X9a5D", "soundcloud": "https://soundcloud.com/doug-stoothoff/fluxwobbles-hidden-chute-submission-for-wncj-23-hosted-by-emscottish-for-itchio-july-2025", "tidal": "http://www.tidal.com/track/446205231", "amazon": "https://www.amazon.com/dp/B0FGTBNJ3P?linkCode=osi&th=1&psc=1", "apple": "https://geo.music.apple.com/us/album/fluxwobbles-hidden-chute-submission-for-wncj-23-hosted/1824984601?i=1824984602&app=music&ls=1"},
  {"key": "bgm30", "url": "assets/music/bgm30.mp3", "serial": "1003", "remaster": "", "release_no": 433, "release_number": "CDXXXIII", "title_label": "Bizven", "album": "Blagъ", "spotify": "https://open.spotify.com/track/3IADFdNkfIzSjFgXKbVnco", "soundcloud": "https://soundcloud.com/doug-stoothoff/bizven", "tidal": "http://www.tidal.com/track/447375026", "amazon": "https://www.amazon.com/dp/B0FH8ZM2NJ?linkCode=osi&th=1&psc=1", "apple": "https://geo.music.apple.com/us/album/bizven-submission-to-wncj24-hosted-by-emscottish-for/1826183712?i=1826183713&app=music&ls=1"},
  {"key": "midi-bwv1000", "url": "assets/music/bwv1000.mid", "title_label": "Lute Suite in E minor, BWV 1000", "release_number": "BWV 1000", "composer": "Johann Sebastian Bach (1685–1750)", "album": "Baroque Counterpoint Archive", "isMidi": true, "tempoScale": 2.0},
  {"key": "midi-bwv1043", "url": "assets/music/bach sinfonia 29.mid", "title_label": "Sinfonia No. 29 in E minor, BWV 793", "release_number": "BWV 793", "composer": "Johann Sebastian Bach (1685–1750)", "album": "Baroque Counterpoint Archive", "isMidi": true},
  {"key": "midi-bwv1087", "url": "assets/music/bwv1087.mid", "title_label": "14 Canons on the Goldberg Ground, BWV 1087", "release_number": "BWV 1087", "composer": "Johann Sebastian Bach (1685–1750)", "album": "Baroque Counterpoint Archive", "isMidi": true, "trackMode": "sequential", "canonNames": ["Canon simplex à 2 (Unison)", "All’rovescio (Retrograde-Inversion)", "Canon alla terza (At the Third)", "Canon à 2 (Syncopation)", "Canon per motum contrarium (Contrary Motion)", "Canon à 2 (Stretto)", "Canon per augmentationem (Augmentation + Inversion)", "Canon à 2 per tonos (Modulating by Tones)", "Canon à 4", "Alio modo (Canon simplex variant)", "Canon duplex à 4 (Double Canon)", "Canon à 4 (Extended)", "Canon triplex à 6 (Triple Canon)", "Canon à 4 con variazione"]},
  {"key": "midi-purcell-rondeau", "url": "assets/music/henry purcell rondeau abdelazer.mid", "title_label": "Rondeau — Abdelazer, Z.570/2", "release_number": "Z.570/2", "composer": "Henry Purcell (1659–1695)", "album": "Baroque Counterpoint Archive", "isMidi": true, "tempoScale": 2.25},
  {"key": "midi-scarlatti-k96", "url": "assets/music/scarlatti Sonata in D K.96, Allegrissimo.mid", "title_label": "Sonata in D major, K.96 (Allegrissimo)", "release_number": "K.96 / L.465", "composer": "Domenico Scarlatti (1685–1757)", "album": "Baroque Counterpoint Archive", "isMidi": true},
  {"key": "midi-scarlatti-k531", "url": "assets/music/scarlatti sonata in E allegro k531.mid", "title_label": "Sonata in E major, K.531 (Allegro)", "release_number": "K.531 / L.430", "composer": "Domenico Scarlatti (1685–1757)", "album": "Baroque Counterpoint Archive", "isMidi": true},
  {"key": "midi-scarlatti-k491", "url": "assets/music/scarlatti sonata in d allegro k491.mid", "title_label": "Sonata in D minor, K.491 (Allegro)", "release_number": "K.491 / L.164", "composer": "Domenico Scarlatti (1685–1757)", "album": "Baroque Counterpoint Archive", "isMidi": true},
];

export class MusicManager {
  constructor(game) {
    this.game = game;
    this.music = MUSIC_DB.map((t) => ({ ...t }));
    this.splashMusic = this.music.filter((t) => t.key === 'titlebgm' || t.key === 'hi-entry-bgm');
    this.gameMusic   = this.music.filter((t) => t.key !== 'titlebgm' && t.key !== 'hi-entry-bgm');
    this.currentTrackIndex = 0;
    this.currentTrack = null;
    this.currentTrackMeta = this.music[0];
    this.muted = false;

    const saved = (() => {
      try { return JSON.parse(localStorage.getItem('chiralmirror_v3_audio')) || {}; }
      catch (_) { return {}; }
    })();
    this.musicVolume = saved.music !== undefined ? Number(saved.music) : 0.72;
    this.sfxVolume   = saved.sfx   !== undefined ? Number(saved.sfx)   : 0.75;
    this.muted       = Boolean(saved.muted);

    this._audioEl = null;
    this._sfxCtx = null;
    this._barEl = typeof document !== 'undefined' ? document.getElementById('musicDisplay') : null;
    this._renderBar();

    if (typeof window !== 'undefined' && window.dpsDesktop && window.dpsDesktop.onStopMusic) {
      window.dpsDesktop.onStopMusic(() => this.stopAllMusic());
    }
  }

  saveVolumes() {
    try {
      localStorage.setItem('chiralmirror_v3_audio', JSON.stringify({
        music: this.musicVolume,
        sfx: this.sfxVolume,
        muted: this.muted,
      }));
    } catch (_) {}
  }

  getMusicVol(baseVol = 0.28) {
    return this.muted ? 0 : Math.max(0, Math.min(1, baseVol * this.musicVolume));
  }

  // Smart offline audio source candidates: Electron Desktop prefers .opus, Web/Itch prefers .ogg then .mp3
  _audioCandidates(url) {
    const base = url.replace(/\.(mp3|ogg|opus)$/i, '');
    const isDesk = typeof window !== 'undefined' && Boolean(window.dpsDesktop);
    return isDesk
      ? [`${base}.opus`, `${base}.ogg`, `${base}.mp3`]
      : [`${base}.ogg`, `${base}.mp3`, `${base}.opus`];
  }

  preload() {
    // HTMLAudioElement streams on demand so BootScene finishes in <200ms with zero RAM bloat!
  }

  create() {
    this._renderBar();
  }

  _playMeta(track) {
    if (!track || !track.url) return;
    this.stopAllMusic();
    this.currentTrackMeta = track;
    const idxInGame = this.gameMusic.findIndex((t) => t.key === track.key);
    if (idxInGame >= 0) this.currentTrackIndex = idxInGame;

    if (track.isMidi) {
      const m = new MidiSynth(
        track.key, track.url,
        this.getMusicVol(0.06) * (track.volumeScale || 1.0),
        track.tempoScale || 1.0,
        track.trackMode || 'merge',
        track.canonNames || null
      );
      this.currentTrack = m;
      m.play();
    } else if (typeof Audio !== 'undefined') {
      const cands = this._audioCandidates(track.url);
      let ci = 0;
      const el = new Audio();
      el.loop = true;
      el.volume = this.getMusicVol(track.key === 'titlebgm' ? 0.34 : 0.28);
      el.addEventListener('error', () => {
        ci++;
        if (ci < cands.length && this._audioEl === el) {
          el.src = cands[ci];
          el.play().catch(() => {});
        }
      });
      el.src = cands[0];
      this._audioEl = el;
      this.currentTrack = { key: track.key, el };
      el.play().catch(() => {});
    }
    this._renderBar();
  }

  playTrack(key) {
    if (this.currentTrack && this.currentTrack.key === key) {
      this._renderBar();
      return;
    }
    const track = this.music.find((t) => t.key === key) || this.music[0];
    this._playMeta(track);
  }

  playRandomTrack() {
    if (!this.gameMusic.length) return;
    let next = this.currentTrackIndex;
    if (this.gameMusic.length > 1) {
      do { next = Math.floor(Math.random() * this.gameMusic.length); }
      while (next === this.currentTrackIndex);
    }
    this.currentTrackIndex = next;
    this._playMeta(this.gameMusic[next]);
  }

  nextTrack() {
    const all = this.music;
    const cur = all.findIndex((t) => t.key === (this.currentTrackMeta && this.currentTrackMeta.key));
    const nxt = (cur + 1) % all.length;
    this._playMeta(all[nxt]);
  }

  previousTrack() {
    const all = this.music;
    const cur = all.findIndex((t) => t.key === (this.currentTrackMeta && this.currentTrackMeta.key));
    const prv = (cur - 1 + all.length) % all.length;
    this._playMeta(all[prv]);
  }

  toggleMute() {
    this.muted = !this.muted;
    this._applyVolume();
    this.saveVolumes();
    this._renderBar();
  }

  _applyVolume() {
    if (this.currentTrack instanceof MidiSynth) {
      this.currentTrack.setVolume(this.getMusicVol(0.06));
    } else if (this._audioEl) {
      const base = this.currentTrackMeta && this.currentTrackMeta.key === 'titlebgm' ? 0.34 : 0.28;
      this._audioEl.volume = this.getMusicVol(base);
    }
  }

  stopAllMusic() {
    if (this.currentTrack instanceof MidiSynth) {
      try { this.currentTrack.stop(); } catch (_) {}
    }
    if (this._audioEl) {
      try { this._audioEl.pause(); this._audioEl.src = ''; } catch (_) {}
      this._audioEl = null;
    }
    this.currentTrack = null;
  }

  // Backward-compatible shims for scenes & playthrough recorder
  createNowPlayingText() { this._renderBar(); }
  updateNowPlayingText() { this._renderBar(); }
  createVolumeSlider() {}
  destroyVolumeSlider() {}

  // Built-in pure WebAudio lab SFX synthesizer (zero external deps, crisp stereochemistry tactile audio)
  playSfx(kind = 'click') {
    if (this.muted || this.sfxVolume <= 0.01 || typeof window === 'undefined') return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!this._sfxCtx) this._sfxCtx = new Ctx();
      if (this._sfxCtx.state === 'suspended') this._sfxCtx.resume().catch(() => {});
      const ctx = this._sfxCtx;
      const now = ctx.currentTime;
      const vol = 0.16 * this.sfxVolume;

      const tone = (freq, dur, type = 'sine', delay = 0, freqEnd = null) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now + delay);
        if (freqEnd) osc.frequency.exponentialRampToValueAtTime(freqEnd, now + delay + dur);
        g.gain.setValueAtTime(0.0001, now + delay);
        g.gain.linearRampToValueAtTime(vol, now + delay + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(now + delay); osc.stop(now + delay + dur + 0.02);
      };

      if (kind === 'invert' || kind === 'flip') {
        tone(340, 0.09, 'triangle', 0, 580);
        tone(580, 0.08, 'sine', 0.06, 440);
      } else if (kind === 'ph' || kind === 'charge') {
        tone(260, 0.10, 'sine', 0, 390);
      } else if (kind === 'send') {
        tone(420, 0.14, 'triangle', 0, 760);
      } else if (kind === 'gate_pass') {
        if (window.polyasset && window.polyasset.playSound) {
          try { window.polyasset.playSound('./polyasset/ornaments/polarimeter_pulse.doa', { volume: this.sfxVolume * 0.45 }); } catch (_) {}
        }
        tone(660, 0.08, 'sine', 0, 880);
      } else if (kind === 'gate_block' || kind === 'fail') {
        tone(220, 0.16, 'sawtooth', 0, 140);
        tone(165, 0.18, 'triangle', 0.08, 110);
      } else if (kind === 'lock' || kind === 'win') {
        if (window.polyasset && window.polyasset.playSound) {
          try { window.polyasset.playSound('./polyasset/ornaments/chiral_lock_flourish.doa', { volume: this.sfxVolume * 0.55 }); } catch (_) {}
        }
        tone(523.25, 0.16, 'triangle', 0.00);
        tone(659.25, 0.16, 'triangle', 0.09);
        tone(783.99, 0.22, 'triangle', 0.18);
        tone(1046.5, 0.34, 'sine',     0.27);
      } else if (kind === 'tab') {
        tone(520, 0.06, 'sine', 0, 620);
      } else {
        tone(480, 0.05, 'sine', 0, 540);
      }
    } catch (_) {}
  }

  _openOutbound(url, label) {
    if (!url || !url.startsWith('http')) return;
    if (window.dpsDesktop && window.dpsDesktop.openListen) {
      window.dpsDesktop.openListen(url, label);
    } else {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  }

  _renderBar() {
    if (!this._barEl) this._barEl = typeof document !== 'undefined' ? document.getElementById('musicDisplay') : null;
    const bar = this._barEl;
    if (!bar) return;

    const t = this.currentTrackMeta || this.music[0];
    const idx = Math.max(0, this.music.findIndex((x) => x.key === t.key)) + 1;
    const total = this.music.length;
    const underSteam = Boolean(window.dpsDesktop && window.dpsDesktop.steam && window.dpsDesktop.steam().underSteam);
    const greek = formatGreekRemaster(t.remaster);

    const serialHtml = t.serial
      ? `<span class="md-serial">#${t.serial}${greek ? `<span class="md-greek">${greek}</span>` : ''}</span>`
      : '';
    const romanHtml = t.release_number
      ? `<span class="md-roman">[${t.release_number}${greek ? `<span class="md-greek">${greek}</span>` : ''}]</span>`
      : '';

    const credit = t.isMidi
      ? `<span class="md-composer">${t.composer || 'Baroque Archive'}</span>`
      : `by Douglas P. Stoothoff · <span class="md-album">${t.album || ''}</span>`;

    const svcs = (!t.isMidi && !underSteam) ? [
      { cls: 'sp', name: 'Spotify', url: t.spotify },
      { cls: 'ap', name: 'Apple', url: t.apple },
      { cls: 'sc', name: 'SC', url: t.soundcloud },
      { cls: 'td', name: 'Tidal', url: t.tidal },
      { cls: 'az', name: 'Amz', url: t.amazon },
    ].filter((s) => s.url && s.url.startsWith('http')) : [];

    const linksHtml = svcs.length
      ? `<div class="md-links">${svcs.map((s) => `<button class="md-svc ${s.cls}" data-url="${s.url}" data-name="${s.name}">${s.name}</button>`).join('')}</div>`
      : '';

    bar.innerHTML = `
      <div class="md-left">
        <span class="md-glyph">♪</span>
        ${serialHtml}
        ${romanHtml}
        <div class="md-title-wrap">
          <div class="md-title">${t.title_label}</div>
          <div class="md-sub">${credit}</div>
        </div>
      </div>
      <div class="md-controls">
        <button class="md-btn" id="md-prev" title="Previous Track ([)">◀</button>
        <button class="md-btn" id="md-shuf" title="Shuffle Track (M)">⇄</button>
        <button class="md-btn" id="md-next" title="Next Track (])">▶</button>
        <span class="md-counter">${idx}/${total}</span>
        <button class="md-btn" id="md-mute" title="Mute / Unmute">${this.muted ? '🔇' : '🔊'}</button>
      </div>
      <div class="md-sliders">
        <label class="md-slider-lbl">MUS<input id="md-mus" type="range" min="0" max="100" value="${Math.round(this.musicVolume * 100)}"></label>
        <label class="md-slider-lbl">SFX<input id="md-sfx" type="range" min="0" max="100" value="${Math.round(this.sfxVolume * 100)}"></label>
      </div>
      ${linksHtml}
    `;

    bar.querySelector('#md-prev')?.addEventListener('click', () => { this.playSfx('click'); this.previousTrack(); });
    bar.querySelector('#md-shuf')?.addEventListener('click', () => { this.playSfx('click'); this.playRandomTrack(); });
    bar.querySelector('#md-next')?.addEventListener('click', () => { this.playSfx('click'); this.nextTrack(); });
    bar.querySelector('#md-mute')?.addEventListener('click', () => { this.toggleMute(); });
    bar.querySelector('#md-mus')?.addEventListener('input', (e) => {
      this.musicVolume = Number(e.target.value) / 100;
      if (this.muted && this.musicVolume > 0) this.muted = false;
      this._applyVolume();
      this.saveVolumes();
    });
    bar.querySelector('#md-sfx')?.addEventListener('input', (e) => {
      this.sfxVolume = Number(e.target.value) / 100;
      this.saveVolumes();
    });
    bar.querySelectorAll('.md-svc').forEach((btn) => {
      btn.addEventListener('click', () => this._openOutbound(btn.dataset.url, btn.dataset.name));
    });
  }
}
