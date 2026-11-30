// live/chiral-wasm.js — Loads live/chiral_kernel.wasm with automatic 1e-9 JS twin fallback.
import { JS_KERNEL, ATOM_IDS, GATE_IDS } from './chiral-kernel.js';

export { ATOM_IDS, GATE_IDS };

export const CHIRAL = {
  source: 'js-twin',
  ready: false,
  ...JS_KERNEL,
};

let _bootPromise = null;

export function bootChiralWasm(wasmUrl = './chiral_kernel.wasm') {
  if (_bootPromise) return _bootPromise;
  _bootPromise = (async () => {
    try {
      const resp = await fetch(wasmUrl);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const bytes = await resp.arrayBuffer();
      const { instance } = await WebAssembly.instantiate(bytes, {});
      const ex = instance.exports;
      for (const key of Object.keys(JS_KERNEL)) {
        if (typeof ex[key] === 'function') CHIRAL[key] = ex[key];
      }
      CHIRAL.source = 'wasm';
      CHIRAL.ready = true;
    } catch (_err) {
      CHIRAL.source = 'js-twin';
      CHIRAL.ready = true;
    }
    if (typeof window !== 'undefined') window.CHIRAL_KERNEL = CHIRAL;
    return CHIRAL;
  })();
  return _bootPromise;
}
