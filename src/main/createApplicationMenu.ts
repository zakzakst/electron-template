import { app, BrowserWindow, Menu } from "electron";

export const createApplicationMenu = (mainWindow: BrowserWindow) => {
  const template: Electron.MenuItemConstructorOptions[] = [
    {
      label: "ファイル",
      submenu: [
        {
          label: "アプリを終了",
          accelerator: "CommandOrControl+Q",
          click: () => {
            app.quit();
          },
        },
      ],
    },
    {
      label: "表示",
      submenu: [
        {
          label: "再読み込み",
          accelerator: "CommandOrControl+R",
          click: () => {
            mainWindow?.webContents.reload();
          },
        },
        {
          label: "開発者ツール",
          accelerator: "F12",
          click: () => {
            mainWindow?.webContents.toggleDevTools();
          },
        },
      ],
    },
    {
      label: "編集",
      submenu: [
        { role: "undo" },
        { role: "redo" },
        { type: "separator" },
        { role: "cut" },
        { role: "copy" },
        { role: "paste" },
        { role: "selectAll" },
      ],
    },
  ];

  const menu = Menu.buildFromTemplate(template);

  Menu.setApplicationMenu(menu);
};
