from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from typing import Optional
import os
from comfy_client import ComfyClient

app = FastAPI()

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify the frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Serve static files (generated images)
output_dir = os.path.join(os.path.dirname(os.path.dirname(__file__)), "outputs")
os.makedirs(output_dir, exist_ok=True)
app.mount("/outputs", StaticFiles(directory=output_dir), name="outputs")

class GenerateRequest(BaseModel):
    positive_prompt: str
    negative_prompt: str = ""
    steps: int = 4
    width: int = 512
    height: int = 512

@app.get("/api/health")
async def health_check():
    return {"status": "ok"}

@app.post("/api/generate")
async def generate_logo(request: GenerateRequest):
    client = ComfyClient()
    try:
        images = client.generate(
            positive_prompt=request.positive_prompt,
            negative_prompt=request.negative_prompt,
            steps=request.steps,
            width=request.width,
            height=request.height
        )
        
        # Return URLs for the generated images
        # Assuming the server is running on localhost:8000
        image_urls = [f"/outputs/{img}" for img in images]
        return {"images": image_urls}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
