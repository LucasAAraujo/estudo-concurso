@echo off
chcp 65001 >nul
title Central de Estudos TI — TCE-GO & BACEN (Auto-Sync GitHub)
cd /d "%~dp0"

echo ==============================================================
echo   Central de Estudos TI (TCE-GO & BACEN)
echo ==============================================================
echo.
echo [1/3] Puxando atualizacoes do GitHub (pull + merge inteligente)...
node sync-git.js pull
echo.
echo [2/3] Abrindo navegador em http://localhost:3456 ...
start "" http://localhost:3456
echo.
echo [3/3] Iniciando servidor com auto-commit e auto-push no GitHub...
echo       (Cada card alterado salva no disco e envia pro GitHub automaticamente)
echo.
node server.js
pause
