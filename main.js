const { app, BrowserWindow } = require('electron');
const path = require('path');
const { exec } = require('child_process');

let mainWindow;
let apiProcess = null;

function startApi() {
    // BURAYI KENDİ .COMMAND DOSYANIZIN YOLUYLA DEĞİŞTİRİN
    const commandPath = '/Users/kilicalibayrak/Desktop/adsız\ klasör/whisperSpeechToText/WhisperWebAPI/bin/Release/net10.0/osx-arm64/publish/Whisper_Baslat.command'; 

    apiProcess = exec(`export ASPNETCORE_ENVIRONMENT=Development && sh "${commandPath}"`, (error, stdout, stderr) => {
        if (error) {
            console.error(`API Başlatılamadı: ${error}`);
            return;
        }
    });

    console.log("Arka planda .NET API tetiklendi.");
}

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1200,
        height: 800,
        title: "Benim .NET API Uygulamam",
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true
        }
    });

    // API'nizin ayağa kalktığı localhost adresini yazın 
    // (.command dosyanız açıldığında tarayıcıda hangi adres açılıyorsa o olmalı)
    mainWindow.loadURL('http://localhost:5000');

    mainWindow.on('closed', () => {
        mainWindow = null;
    });
}

// Electron hazır olduğunda tetiklenir
app.whenReady().then(() => {
    startApi(); // Önce API'yi başlatıyoruz
    
    setTimeout(createWindow, 2500); // API'nin uyanması için 2.5 saniye sonra pencereyi açıyoruz
});

// Tüm pencereler kapatıldığında
app.on('window-all-closed', () => {
    // Arka plandaki .NET API sürecini de kapat ki bilgisayarı yormasın
    if (apiProcess) {
        apiProcess.kill();
    }
    if (process.platform !== 'darwin') {
        app.quit();
    }
});