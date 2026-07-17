const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electron', {
  ping: async (args) => {
    // console.log("ARGS: ", args);
    const data = await ipcRenderer.invoke('ping', args);
    // console.log("Data: ", data);
    return data;
  },
  setError: (message) => {
    ipcRenderer.send('set-error-message', message);
  }
});
