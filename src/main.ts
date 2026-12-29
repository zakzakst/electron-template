import { app, BrowserWindow, Tray, Menu, globalShortcut } from 'electron';
import path from 'node:path';
import started from 'electron-squirrel-startup';
import { ipcMainInit } from './main/ipcs';
import { registerShortcuts } from './main/registerShortcuts';
import { createApplicationMenu } from './main/createApplicationMenu';

if (started) {
  app.quit();
}

let tray: Tray | null = null;
let isQuitting = false;

const createWindow = (): BrowserWindow => {
  const mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
    },
    resizable: true,
    minWidth: 500,
    minHeight: 300,
    alwaysOnTop: false,
    show: false,
    icon: path.join(app.getAppPath(), 'public', 'favicon.ico'),
  });

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  mainWindow.on('close', (event) => {
    if (!isQuitting) {
      event.preventDefault();
      mainWindow.hide();
    }
  });

  if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
    mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
  } else {
    mainWindow.loadFile(
      path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`),
    );
  }

  return mainWindow;
};

const createTray = (mainWindow: BrowserWindow) => {
  tray = new Tray(path.join(app.getAppPath(), 'public', 'tray.png'));
  tray.setToolTip('Electron Learning');

  const contextMenu = Menu.buildFromTemplate([
    {
      label: 'アプリを表示',
      click: () => {
        mainWindow?.show();
      },
    },
    {
      label: 'アプリを終了',
      click: () => {
        isQuitting = true;
        app.quit();
      },
    },
  ]);

  tray.setContextMenu(contextMenu);
};

app.whenReady().then(() => {
  const mainWindow = createWindow();
  createTray(mainWindow);
  registerShortcuts(mainWindow);
  createApplicationMenu(mainWindow);

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

ipcMainInit();
