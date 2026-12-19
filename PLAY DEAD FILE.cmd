@echo off
title DEAD FILE
rem Double-click this file to download DEAD FILE and start it. GitHub can not hold the game itself in the code
rem (its main file is 250 MB), so this fetches the installer from the latest release.
echo.
echo   DEAD FILE
echo   Downloading the game from GitHub, about 120 MB. Wait a minute...
echo.
set "OUT=%TEMP%\DEAD-FILE-Setup.exe"
curl.exe -L --fail --progress-bar -o "%OUT%" "https://github.com/FIYADH/dead-file/releases/latest/download/DEAD-FILE-Setup.exe"
if errorlevel 1 (
  echo.
  echo   The download failed. Get the game by hand here:
  echo   https://github.com/FIYADH/dead-file/releases/latest
  start "" "https://github.com/FIYADH/dead-file/releases/latest"
  pause
  exit /b 1
)
echo   Installing. If Windows says "Windows protected your PC", click More info, then Run anyway.
start "" "%OUT%"
