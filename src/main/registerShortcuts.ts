import { BrowserWindow, globalShortcut } from 'electron';

export const registerShortcuts = (mainWindow: BrowserWindow) => {
  const registered = globalShortcut.register(
    'CommandOrControl+Shift+Space',
    () => {
      if (!mainWindow) {
        createWindow();
      }

      mainWindow?.show();
      mainWindow?.focus();
    },
  );

  if (!registered) {
    console.error('ショートカットの登録に失敗しました');
  }
};
