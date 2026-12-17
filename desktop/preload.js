'use strict';
// The only door between the game page and the app. It can pick (or let the gun pick), load, and delete the one chosen file; nothing else.
const { contextBridge, ipcRenderer, webUtils } = require('electron');

const cfg = ipcRenderer.sendSync('df:config');

const api = {
  server: cfg.server,
  version: cfg.version,
  pick: () => ipcRenderer.invoke('df:pick'),
  pickRandom: () => ipcRenderer.invoke('df:pick-random'),
  takeDropped: file => ipcRenderer.invoke('df:take-path', webUtils.getPathForFile(file)),
  arm: () => ipcRenderer.invoke('df:arm'),
  disarm: () => ipcRenderer.invoke('df:disarm'),
  current: () => ipcRenderer.invoke('df:current'),
  destroy: () => ipcRenderer.invoke('df:destroy'),
  onJoin: fn => { ipcRenderer.on('df:join', (_e, code) => fn(code)); }
};
if (cfg.test) api.testStage = p => ipcRenderer.invoke('df:test-stage', p);

contextBridge.exposeInMainWorld('deadfileNative', api);
