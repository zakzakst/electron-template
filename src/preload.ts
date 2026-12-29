import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('ipc', {
  ipcSample: () => {
    return ipcRenderer.invoke('ipc-sample');
  },
});
