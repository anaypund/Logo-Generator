# Logo Generator

Text-to-logo web app. A React frontend sends a prompt to a FastAPI backend, which runs a
[ComfyUI](https://github.com/comfyanonymous/ComfyUI) workflow (Qwen-Image, 4-step Lightning LoRA) and
returns the generated image.

```
Browser ──► Vite :5173 ──┬─ /api, /outputs ─► FastAPI backend :8000 ──► ComfyUI :8188
                         └─ /comfy ─────────────────────────────────────►
```

## Project layout

| Path | What it is |
| --- | --- |
| `frontend/` | React + Vite + Tailwind UI |
| `backend/` | FastAPI server (`main.py`) and ComfyUI client (`comfy_client.py`) |
| `workflow.json` | ComfyUI workflow (API format) the backend runs |
| `main.py` | Standalone CLI script for testing a ComfyUI workflow |
| `start_comfyui.bat` | Launches ComfyUI with the flags this project needs |
| `start_ngrok.bat` | Optional: exposes the app publicly through an ngrok tunnel |
| `Comfy UI/ComfyUI/` | Your ComfyUI install (not in this repo, see step 2) |

## Requirements

- Windows, Python 3.10, Node.js 20.19+ (required by Vite 7)
- NVIDIA GPU (developed on an RTX 4060 Laptop, 8 GB VRAM)
- 32 GB RAM and a large Windows paging file (see [Troubleshooting](#troubleshooting))
- About 30 GB of disk space for the models

## Setup

### 1. Python environment

From the project root:

```powershell
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

### 2. Install ComfyUI

ComfyUI is not part of this repo. Clone it to `Comfy UI/ComfyUI` and install it into the same `.venv`:

```powershell
git clone https://github.com/comfyanonymous/ComfyUI "Comfy UI/ComfyUI"
pip install torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu126
pip install -r "Comfy UI/ComfyUI/requirements.txt"
```

### 3. Download the models

Put these files in the matching folders under `Comfy UI/ComfyUI/models/`. They are the files
`workflow.json` refers to:

| File | Folder |
| --- | --- |
| `qwen_image_fp8_e4m3fn.safetensors` | `diffusion_models/` |
| `qwen_2.5_vl_7b_fp8_scaled.safetensors` | `text_encoders/` |
| `qwen_image_vae.safetensors` | `vae/` |
| `Qwen-Image-Lightning-4steps-V1.0.safetensors` | `loras/` |

The Qwen-Image files are published in the
[Comfy-Org/Qwen-Image_ComfyUI](https://huggingface.co/Comfy-Org/Qwen-Image_ComfyUI) repo on Hugging Face,
and the Lightning LoRA in [lightx2v/Qwen-Image-Lightning](https://huggingface.co/lightx2v/Qwen-Image-Lightning).

### 4. Configure environment

Copy `.env.example` to `.env`. The defaults work when ComfyUI runs on the same machine:

```
COMFYUI_SERVER_ADDRESS=localhost:8188
```

### 5. Install frontend dependencies

```powershell
cd frontend
npm install
```

## Running

Start the three services, each in its own terminal, from the project root:

```powershell
# 1. ComfyUI (port 8188)
.\start_comfyui.bat

# 2. Backend (port 8000)
.venv\Scripts\python.exe backend\main.py

# 3. Frontend (port 5173)
cd frontend
npm run dev
```

Open <http://localhost:5173>.

Check that the backend is up with <http://localhost:8000/api/health>, which should return `{"status":"ok"}`.
Generated images are saved to `outputs/`.

### Optional: share over the internet with ngrok

1. Download `ngrok.exe` from <https://ngrok.com/download> into the project root.
2. Create `ngrok.yml` in the project root:

   ```yaml
   version: "3"
   agent:
     authtoken: <your-ngrok-authtoken>
   tunnels:
     frontend:
       proto: http
       addr: 5173
   ```

3. With the three services running, start `start_ngrok.bat`.

`ngrok.yml` holds your token and is git-ignored. Don't commit it.

## Troubleshooting

**ComfyUI crashes while loading the model (`access violation` in `c10.dll`, no Python error).**
Windows ran out of committable memory (RAM plus paging file) while loading the 19 GB UNet.
Enlarge the paging file: `sysdm.cpl` → Advanced → Performance Settings → Advanced → Virtual memory →
untick "Automatically manage" → set a custom size of about 30000 MB on a drive with free space → restart.
Closing other memory-heavy apps before launching also helps.

`start_comfyui.bat` already passes `--disable-pinned-memory --disable-cuda-malloc` to avoid related crashes.
Don't add `--highvram` or `--gpu-only`, because the model is far larger than 8 GB of VRAM.

**Out of memory on a smaller GPU.** ComfyUI offloads layers automatically. If it still fails, add
`--lowvram` to `start_comfyui.bat`.
