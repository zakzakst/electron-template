export {};

declare global {
  interface Window {
    ipc: {
      ipcSample: () => Promise<string>;
    };
  }
}
