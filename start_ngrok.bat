@echo off
REM ─────────────────────────────────────────────────────────────────────────
REM  Start ngrok for the Logo Generator project
REM  Only port 5173 (Vite) is exposed. Vite proxies:
REM    /api      → localhost:8000  (FastAPI backend)
REM    /outputs  → localhost:8000  (static images)
REM    /comfy    → localhost:8188  (ComfyUI, incl. WebSocket)
REM ─────────────────────────────────────────────────────────────────────────

echo Starting ngrok tunnel on port 5173...
echo Make sure all three services are running:
echo   - Frontend  : npm run dev  (port 5173)
echo   - Backend   : python main.py  (port 8000)
echo   - ComfyUI   : start_comfyui.bat  (port 8188, --lowvram, models stay cached in RAM)
echo.

REM Load NGROK_AUTHTOKEN from .env (kept out of ngrok.yml so it is never committed)
for /f "usebackq tokens=1,* delims==" %%A in (".env") do (
    if "%%A"=="NGROK_AUTHTOKEN" set "NGROK_AUTHTOKEN=%%B"
)
if not defined NGROK_AUTHTOKEN (
    echo NGROK_AUTHTOKEN is missing from .env
    pause
    exit /b 1
)

.\ngrok.exe start --config ngrok.yml --authtoken %NGROK_AUTHTOKEN% frontend

pause
