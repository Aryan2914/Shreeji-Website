@echo off
cd /d "%~dp0"
echo ====================================================
echo  Shreeji Infotech - TallyPrime Dry-Run Preview
echo  (Reads Tally only - uploads NOTHING online)
echo ====================================================
node sync.mjs --dry-run
echo.
pause
