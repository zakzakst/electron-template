import { ipcMain } from 'electron';
import { ipcSample } from './ipcSample';

export const ipcMainInit = () => {
  ipcMain.handle('ipc-sample', ipcSample);
};
