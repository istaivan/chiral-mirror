// live/saveManager.js — Dual-layer Save Register (5 web / 8 desktop named callsign slots)
// Follows Clover Delve & Riders of the Nine Planes persistence contract (localStorage + Electron Auto-Cloud)

const IS_DESKTOP = typeof window !== 'undefined' && Boolean(window.dpsDesktop);
export const MAX_SLOTS = IS_DESKTOP ? 8 : 5;
const STORAGE_KEY = 'chiralmirror_v3_register';
const LEGACY_KEY = 'chiral_mirror_save';
const DESKTOP_FILE = 'chiralmirror_register.json';

function defaultProfile(slotIndex) {
  return {
    slot: slotIndex,
    callsign: slotIndex === 0 ? 'NOETHER' : '',
    empty: slotIndex !== 0,
    completed: [],
    stars: {},          // { levelId: 1..3 }
    bestMoves: {},      // { levelId: moves }
    highestLevel: 1,
    endlessBestScore: 0,
    endlessBestStreak: 0,
    totalSolves: 0,
    discoveredCompounds: [],
    updatedAt: slotIndex === 0 ? Date.now() : 0,
  };
}

function defaultRegister() {
  const slots = [];
  for (let i = 0; i < MAX_SLOTS; i++) slots.push(defaultProfile(i));
  return { version: '3.00', activeSlot: 0, slots };
}

class SaveManager {
  constructor() {
    this.register = this._loadLocal();
    this._migrateLegacy();
    this._hydrateDesktop();
  }

  _loadLocal() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.slots)) {
          while (parsed.slots.length < MAX_SLOTS) {
            parsed.slots.push(defaultProfile(parsed.slots.length));
          }
          parsed.activeSlot = Math.max(0, Math.min(MAX_SLOTS - 1, parsed.activeSlot | 0));
          return parsed;
        }
      }
    } catch (_) {}
    return defaultRegister();
  }

  _migrateLegacy() {
    try {
      const legacyRaw = localStorage.getItem(LEGACY_KEY);
      if (!legacyRaw) return;
      const leg = JSON.parse(legacyRaw);
      const s0 = this.register.slots[0];
      if (leg && Array.isArray(leg.completed) && s0.completed.length === 0) {
        s0.completed = [...new Set(leg.completed.map(Number).filter((n) => n >= 1 && n <= 72))];
        s0.highestLevel = Math.max(1, Math.min(73, (leg.highestLevel | 0) || 1));
        s0.empty = false;
        s0.updatedAt = Date.now();
        this._persist();
      }
    } catch (_) {}
  }

  async _hydrateDesktop() {
    if (!IS_DESKTOP || !window.dpsDesktop.load) return;
    try {
      const raw = await window.dpsDesktop.load(DESKTOP_FILE);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.slots)) {
          while (parsed.slots.length < MAX_SLOTS) {
            parsed.slots.push(defaultProfile(parsed.slots.length));
          }
          this.register = parsed;
          try { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.register)); } catch (_) {}
        }
      }
    } catch (_) {}
  }

  _persist() {
    const json = JSON.stringify(this.register);
    try { localStorage.setItem(STORAGE_KEY, json); } catch (_) {}
    if (IS_DESKTOP && window.dpsDesktop.save) {
      try { window.dpsDesktop.save(DESKTOP_FILE, json); } catch (_) {}
    }
  }

  getActive() {
    return this.register.slots[this.register.activeSlot] || this.register.slots[0];
  }

  getSlots() {
    return this.register.slots;
  }

  selectSlot(idx, callsign = null) {
    const i = Math.max(0, Math.min(MAX_SLOTS - 1, idx | 0));
    this.register.activeSlot = i;
    const slot = this.register.slots[i];
    if (callsign && String(callsign).trim()) {
      slot.callsign = String(callsign).trim().toUpperCase().slice(0, 12);
      slot.empty = false;
    } else if (slot.empty) {
      slot.callsign = `LAB-${i + 1}`;
      slot.empty = false;
    }
    slot.updatedAt = Date.now();
    this._persist();
    return slot;
  }

  renameSlot(idx, callsign) {
    const i = Math.max(0, Math.min(MAX_SLOTS - 1, idx | 0));
    const slot = this.register.slots[i];
    const clean = String(callsign || '').trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 12);
    slot.callsign = clean || `LAB-${i + 1}`;
    slot.empty = false;
    slot.updatedAt = Date.now();
    this._persist();
    return slot;
  }

  clearSlot(idx) {
    const i = Math.max(0, Math.min(MAX_SLOTS - 1, idx | 0));
    this.register.slots[i] = defaultProfile(i);
    if (i === this.register.activeSlot) {
      this.register.slots[i].empty = false;
      this.register.slots[i].callsign = i === 0 ? 'NOETHER' : `LAB-${i + 1}`;
      this.register.slots[i].updatedAt = Date.now();
    }
    this._persist();
  }

  recordLevelSolve(levelId, stars = 3, moves = 1) {
    const slot = this.getActive();
    slot.empty = false;
    if (!slot.completed.includes(levelId)) slot.completed.push(levelId);
    slot.completed.sort((a, b) => a - b);
    slot.stars[levelId] = Math.max(slot.stars[levelId] || 0, stars);
    if (!slot.bestMoves[levelId] || moves < slot.bestMoves[levelId]) {
      slot.bestMoves[levelId] = moves;
    }
    slot.highestLevel = Math.max(slot.highestLevel || 1, Math.min(73, levelId + 1));
    slot.totalSolves = (slot.totalSolves || 0) + 1;
    slot.updatedAt = Date.now();
    this._persist();
    return slot;
  }

  recordEndlessRun(score, streak, compoundName = '') {
    const slot = this.getActive();
    slot.empty = false;
    slot.endlessBestScore = Math.max(slot.endlessBestScore || 0, score | 0);
    slot.endlessBestStreak = Math.max(slot.endlessBestStreak || 0, streak | 0);
    if (compoundName && !slot.discoveredCompounds.includes(compoundName)) {
      slot.discoveredCompounds.push(compoundName);
    }
    slot.updatedAt = Date.now();
    this._persist();
    return slot;
  }

  totalStars() {
    const slot = this.getActive();
    return Object.values(slot.stars || {}).reduce((a, b) => a + (b | 0), 0);
  }

  isCompleted(levelId) {
    return this.getActive().completed.includes(levelId);
  }

  flush() {
    this._persist();
  }
}

export const saveManager = new SaveManager();
if (typeof window !== 'undefined' && window.dpsDesktop && window.dpsDesktop.onFlush) {
  window.dpsDesktop.onFlush(() => {
    saveManager.flush();
    window.dpsDesktop.flushed();
  });
}
