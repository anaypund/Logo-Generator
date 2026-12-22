@echo off
REM ─────────────────────────────────────────────────────────────────────────
REM  Start ComfyUI for the Logo Generator project
REM  The Qwen UNet (fp8) is 19 GB, far more than the 8 GB GPU, so it can never
REM  sit fully in VRAM. --lowvram streams it to the GPU in parts, and ComfyUI
REM  keeps the loaded models cached in system RAM, so after the first
REM  generation nothing is re-read from disk until this process is stopped.
REM  Do NOT use --highvram / --gpu-only here: they force everything into VRAM
REM  and crash with an out-of-memory error.
REM ─────────────────────────────────────────────────────────────────────────

cd /d "%~dp0Comfy UI\ComfyUI"

"%~dp0.venv\Scripts\python.exe" main.py --listen 127.0.0.1 --port 8188 --disable-pinned-memory --disable-cuda-malloc

pause
