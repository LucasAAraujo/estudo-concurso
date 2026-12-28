@echo off
chcp 65001 >nul
title Central de Estudos TI — TCE-GO & BACEN (Auto-Sync GitHub)
cd /d "%~dp0"

echo ==============================================================
echo   Central de Estudos TI (TCE-GO ^& BACEN)
echo ==============================================================
echo.
echo [1/3] Sincronizando CODIGO e DADOS com o GitHub (pull + merge + push)...
node sync-git.js pull
echo.
echo [2/3] Abrindo navegador em http://localhost:3456 ...
start "" http://localhost:3456
echo.
echo [3/3] Iniciando servidor com auto-commit e auto-push (codigo + progresso)...
echo       (Qualquer card ou arquivo alterado salva e sobe pro GitHub automaticamente)
echo.
node server.js
pause
