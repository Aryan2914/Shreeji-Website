@echo off
cd /d "%~dp0"
echo ====================================================
echo  Shreeji Infotech - TallyPrime Stock Groups (Read-Only)
echo ====================================================
node sync.mjs --list-groups
echo.
pause
