const { app, BrowserWindow, shell, dialog } = require('electron');
const path = require('path');

// Otomatik güncelleme (GitHub Releases) — yalnızca paketlenmiş .exe'de çalışır
let autoUpdater = null;
try { autoUpdater = require('electron-updater').autoUpdater; } catch (_) { /* dev modda yok sayılır */ }

let mainWindow = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1024,
    minHeight: 680,
    title: 'Ally Filo Management',
    backgroundColor: '#F6F4EE',
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      // Supabase/CDN çağrıları için (file:// origin'den HTTPS'e) güvenli varsayılanlar
      webSecurity: true
    }
  });

  mainWindow.removeMenu();
  mainWindow.loadFile(path.join(__dirname, 'app', 'index.html'));

  // Uygulama içi harici bağlantılar varsayılan tarayıcıda açılsın
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('http')) shell.openExternal(url);
    return { action: 'deny' };
  });

  mainWindow.on('closed', () => { mainWindow = null; });
}

app.whenReady().then(() => {
  createWindow();

  // Güncelleme kontrolü: yeni sürüm yayınlandıysa indirir, kapanışta kurar
  if (autoUpdater && app.isPackaged) {
    autoUpdater.autoDownload = true;
    autoUpdater.checkForUpdatesAndNotify().catch(() => {});
    autoUpdater.on('update-downloaded', () => {
      dialog.showMessageBox(mainWindow, {
        type: 'info',
        buttons: ['Şimdi yeniden başlat', 'Sonra'],
        defaultId: 0,
        title: 'Güncelleme hazır',
        message: 'Yeni bir sürüm indirildi. Uygulamayı yeniden başlatınca kurulacak.'
      }).then((r) => { if (r.response === 0) autoUpdater.quitAndInstall(); });
    });
  }

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
