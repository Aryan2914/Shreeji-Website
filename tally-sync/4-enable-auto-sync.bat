@echo off
cd /d "%~dp0"
echo ====================================================
echo  Install 10-Minute Background Tally Sync (Read-Only)
echo ====================================================
powershell -ExecutionPolicy Bypass -File "%~dp0install-scheduler.ps1"
echo.
pause
