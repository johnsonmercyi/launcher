const { app, BrowserWindow, ipcMain, Menu } = require('electron');
const path = require('path');
const { fetchSchool } = require('./db/dbUtil');
const { startSystemHotspot, startXAMPP, waitForXAMPP, startLaravel, startBrowser, stopLaravel, getIPv4Address } = require('./electronUtil');

// let isDev = process.env.APP_DEV ? (process.env.APP_DEV.trim() === "true") : false;
let errorDialogWindow = null;
let mainWindow = null;
const createWindow = () => {
  // Create the browser window.
  mainWindow = new BrowserWindow({
    width: 750,
    height: 550,
    resizable: false,
    alwaysOnTop: true,
    title: "Server Starter - Version 3.0 Beta",
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: true,
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  const mainMenuTemplate = [
    {
      label: 'Action',
      submenu: [
        { role: 'reload' },
        { role: 'forceReload' },
      ]
    },
    // Other menu items
  ];

  // mainWindow.setMenu(null);
  const mainMenu = Menu.buildFromTemplate(mainMenuTemplate);
  Menu.setApplicationMenu(mainMenu);

  //loads the react build index html file
  mainWindow.loadURL(`${app.getAppPath()}\\build\\index.html`);
  // mainWindow.loadURL('http://192.168.137.1:3000');

  // mainWindow.loadURL('http://localhost:3000');

  // try {
  //   mainWindow.webContents.loadURL(isDev
  //     ? 'http://localhost:3000'
  //     : `file://${path.join(__dirname, '../build/index.html')}`
  //   )
  // } catch (e) {
  //   console.error(e)
  // }

  // Open the DevTools.
  // mainWindow.webContents.openDevTools();
};

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  createWindow();

  ipcMain.handle('ping', async (event, args) => {
    if (args === "school") {
      console.log("Inititializing xampp...");
      const started = await startXAMPP();
      if (started.status) {
        console.log("Waiting Xampp to start!");
        const outcome = await waitForXAMPP();
        if (outcome.status) {
          console.log("Xampp started!");
          return await fetchSchool();
        } else {
          return outcome;
        }
      } else {
        return await Promise.resolve(started);
      }
    } else if (args === "start_hotspot") {
      return await startSystemHotspot();
    } else if (args[0] === "start_laravel") {
      return await startLaravel(args[1]);
    } else if (args === "stop_laravel") {
      return await stopLaravel();
    } else if (args[0] === "start_browser") {
      return await startBrowser(args[1], args[2]);
    } else if (args === "start_mobile_hotspot") {
      const ipv4 = await getIPv4Address();
      console.log("IPV4 status: ", ipv4.status);
      if (ipv4.status) {
        const isLaravelStarted = await startLaravel(ipv4.ipAddress);
        if (isLaravelStarted.status) {
          console.log("Laravel Started!!!");
          return {
            status: isLaravelStarted.status,
            ipv4: ipv4
          };
        } else {
          return await Promise.resolve(isLaravelStarted);
        }
      } else {
        return await Promise.resolve(ipv4);
      }
    } else if (args[0] === "show_error_dialog") {
      createErrorDialog(args[1]);
    }
  });

  // On macOS it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  })
});

function createErrorDialog(message) {
  errorDialogWindow = new BrowserWindow({
    parent: mainWindow, // Use your parent window instance here
    modal: true, // Make the error dialog modal
    show: false, // Don't show it immediately
    width: 400,
    height: 200,
    resizable: false,
    minimizable: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  errorDialogWindow.removeMenu();

  const encodedMessage = encodeURIComponent(message);
  const filePath = path.join(__dirname, 'errorDialog.html');
  const url = `file://${filePath}?message=${encodedMessage}`;

  // Load the HTML file
  errorDialogWindow.loadURL(url);

  // When the dialog is ready to show, display it
  errorDialogWindow.once('ready-to-show', () => {
    errorDialogWindow.show();
  });

  // Handle window closed event
  errorDialogWindow.on('closed', () => {
    errorDialogWindow = null;
  });
}

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// Listen for the before-quit event
app.on('before-quit', () => {
  // Perform cleanup tasks here
  stopLaravel();
});

app.on('activate', () => {
  // On OS X it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

process.on('uncaughtException', (error) => {
  ipcMain.emit('uncaughtException', error);
});


