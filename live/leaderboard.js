// live/leaderboard.js — Arcade 3-Letter Initials Hall & Local+Electron High Scores (v3.00)
const STORAGE_KEY = 'chiralmirror_v3_hall';
const DESKTOP_FILE = 'chiralmirror_hall.json';

const SEED_ENTRIES = [
  { initials: 'EMN', score: 12400, streak: 18, act: 'ACT VII', mode: 'ENDLESS', ts: 1700000100000 },
  { initials: 'LPS', score: 9850,  streak: 14, act: 'ACT VI',  mode: 'ENDLESS', ts: 1700000090000 },
  { initials: 'RFK', score: 8200,  streak: 12, act: 'ACT V',   mode: 'CAMPAIGN', ts: 1700000080000 },
  { initials: 'CSW', score: 6950,  streak: 11, act: 'ACT V',   mode: 'ENDLESS', ts: 1700000070000 },
  { initials: 'DCH', score: 5600,  streak: 9,  act: 'ACT IV',  mode: 'CAMPAIGN', ts: 1700000060000 },
  { initials: 'PLJ', score: 4400,  streak: 8,  act: 'ACT IV',  mode: 'ENDLESS', ts: 1700000050000 },
  { initials: 'FOK', score: 3500,  streak: 6,  act: 'ACT III', mode: 'CAMPAIGN', ts: 1700000040000 },
  { initials: 'IDN', score: 2650,  streak: 5,  act: 'ACT II',  mode: 'ENDLESS', ts: 1700000030000 },
  { initials: 'LMT', score: 1850,  streak: 4,  act: 'ACT II',  mode: 'CAMPAIGN', ts: 1700000020000 },
  { initials: 'AWN', score: 1200,  streak: 3,  act: 'ACT I',   mode: 'ENDLESS', ts: 1700000010000 },
];

class Leaderboard {
  constructor() {
    this.entries = this._load();
    this._hydrateDesktop();
  }

  _load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr) && arr.length) return arr.slice(0, 20);
      }
    } catch (_) {}
    return SEED_ENTRIES.map((e) => ({ ...e }));
  }

  async _hydrateDesktop() {
    if (typeof window === 'undefined' || !window.dpsDesktop || !window.dpsDesktop.load) return;
    try {
      const raw = await window.dpsDesktop.load(DESKTOP_FILE);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr) && arr.length) {
          this.entries = arr.slice(0, 20);
          try { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.entries)); } catch (_) {}
        }
      }
    } catch (_) {}
  }

  _save() {
    const json = JSON.stringify(this.entries);
    try { localStorage.setItem(STORAGE_KEY, json); } catch (_) {}
    if (typeof window !== 'undefined' && window.dpsDesktop && window.dpsDesktop.save) {
      try { window.dpsDesktop.save(DESKTOP_FILE, json); } catch (_) {}
    }
  }

  getAll() {
    return this.entries.slice().sort((a, b) => (b.score - a.score) || (b.streak - a.streak));
  }

  qualifies(score) {
    if (score <= 0) return false;
    const list = this.getAll();
    return list.length < 15 || score > list[list.length - 1].score;
  }

  submit(initials, score, streak = 0, act = 'ENDLESS', mode = 'ENDLESS') {
    const clean = String(initials || 'AAA').toUpperCase().replace(/[^A-Z0-9]/g, '').padEnd(3, 'A').slice(0, 3);
    const entry = {
      initials: clean,
      score: Math.max(0, Math.round(Number(score) || 0)),
      streak: Math.max(0, streak | 0),
      act: String(act || 'LAB').slice(0, 10),
      mode: String(mode || 'ENDLESS').slice(0, 10),
      ts: Date.now(),
    };
    this.entries.push(entry);
    this.entries = this.getAll().slice(0, 15);
    this._save();
    return this.entries.findIndex((e) => e.ts === entry.ts);
  }
}

export const leaderboard = new Leaderboard();
