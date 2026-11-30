const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('dpsDesktop', {
  host: 'electron',
  product: "Chiral Mirror: Noether's Logic",
  save: (name, json) => ipcRenderer.invoke('dps-save', name, json),
  load: (name) => ipcRenderer.invoke('dps-load', name),
  list: () => ipcRenderer.invoke('dps-list'),
  userData: () => ipcRenderer.invoke('dps-userdata'),
  packaged: () => ipcRenderer.invoke('dps-packaged'),
  onFlush: (fn) => { ipcRenderer.on('dps-flush', fn); },
  onStopMusic: (fn) => { ipcRenderer.on('dps-music-stop', fn); },
  openListen: (url, label) => ipcRenderer.invoke('dps-open-listen', url, label),
  flushed: () => ipcRenderer.invoke('dps-flushed'),
  quit: () => ipcRenderer.invoke('dps-quit'),
  steam: () => {
    try { return ipcRenderer.sendSync('cm-steam-status'); }
    catch (_) { return { attached: false, deck: false, bigPicture: false, underSteam: false }; }
  },
});
