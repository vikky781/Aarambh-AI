# Aarambh: Production-Grade Mental Wellness AI (Indian Stack)

This is a "No Excuses" implementation of a privacy-first, voice-enabled mental wellness assistant.

## features
- **Indian AI Stack**:
  - `Shunya/Whisper-Indic` ASR (Speech-to-Text).
  - `ai4bharat/Airavata` (Mental Health fine-tuned LLM).
  - `Sarvam/OpenHathi` (TTS).
- **Safety**: 2-Stage Crisis Detection (Keyword + DistilBERT).
- **Frontend**: React PWA with Offline Support (IndexedDB).
- **Backend**: Async FastAPI with BentoML-style services.

## 🚀 Manual Run (If Docker Fails)

If `docker-compose` doesn't work, run these two commands in **separate terminals**:

### Terminal 1: Backend (API)
```bash
# Install minimal requirements
pip install -r backend/requirements-demo.txt

# Run Server (Demo Mode)
cd backend
$env:DEMO_MODE="true"
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```
*Backend will be live at `http://localhost:8000/docs`*

### Terminal 2: Frontend (App)
```bash
cd frontend
npm install
npm run dev
```
*App will be live at `http://localhost:5173`*

---

## Setup (Docker Mode)
For the hackathon demo, we default to `DEMO_MODE=true` to run on 4GB RAM without downloading 10GB models.

### Quick Start
Run the entire stack with one command:
```bash
docker-compose up --build
```

### Production Deployment (GPU)
To enable the real models (requires 16GB+ VRAM or Cloud GPU):

1.  Set `DEMO_MODE=false` in `docker-compose.yml`.
2.  Download weights:
    ```bash
    cd backend/models
    # Airavata
    git clone https://huggingface.co/ai4bharat/Airavata
    # Whisper-Indic
    # python download_whisper.py
    ```
3.  Deploy to Render/Railway using the provided `Dockerfile`s.

## Directory Structure
- `/frontend`: React PWA (Vite + Tailwind).
- `/backend`: FastAPI service.
- `/docker`: Container configs.
