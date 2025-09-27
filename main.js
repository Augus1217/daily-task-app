// main.js
const { app, BrowserWindow, shell } = require('electron');
const path = require('path');

// 關閉 Electron 的安全性警告
process.env['ELECTRON_DISABLE_SECURITY_WARNINGS'] = 'true';

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 900,
    height: 750,
    icon: path.join(__dirname, 'assets/icon.png'),
    show: false, // 【第1步】先不要顯示視窗，讓它在背景中建立
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    }
  });

  // 【第2步】監聽一個特殊事件 'ready-to-show'。
  // 這個事件會在頁面內容都載入完畢、準備好被繪製時觸發。
  mainWindow.once('ready-to-show', () => {
    mainWindow.maximize(); // 【第3步】先將視窗在背景中最大化
    mainWindow.show();      // 【第4步】然後再把它顯示出來
  });

  // 載入主畫面
  mainWindow.loadFile('index.html');

  // 設定攔截器，將所有在新視窗中開啟的請求轉交給預設瀏覽器
  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url);
    return { action: 'deny' };
  });
}

// 當 Electron 準備就緒時，建立視窗
app.whenReady().then(() => {
  createWindow();
  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

// 當所有視窗都關閉時，結束應用程式
app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});