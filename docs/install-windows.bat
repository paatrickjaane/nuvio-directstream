@echo off
title Nuvio DirectStream - Windows installer helper
setlocal

set "MANIFEST=https://nuvio-directstream.vercel.app/public/manifest.json"
set "DEEP_LINK=nuvio://nuvio-directstream.vercel.app/public/manifest.json"

echo ============================================================
echo  Nuvio DirectStream - Windows installer helper
echo ============================================================
echo.
echo This helper does only two things:
echo   1. Copies the public manifest URL to your clipboard.
echo   2. Tries to open Nuvio Desktop with the install link.
echo.
echo It needs no admin rights and changes no Windows settings.
echo.

<nul set /p "=%MANIFEST%" | clip
echo [OK] Manifest URL copied to clipboard:
echo      %MANIFEST%
echo.

echo Trying to open Nuvio Desktop...
start "" "%DEEP_LINK%"
echo.
echo If Nuvio opened, confirm the addon install there.
echo.
echo If nothing opened, install manually:
echo   1. Open Nuvio Desktop.
echo   2. Go to Settings -^> Addons -^> Add addon.
echo      (Look under Content ^& Discovery if you do not see Addons.)
echo   3. Press Ctrl+V to paste the manifest URL.
echo   4. Choose Install Addon.
echo   5. If the catalogs do not appear, close and reopen Nuvio Desktop.
echo.
pause
endlocal
