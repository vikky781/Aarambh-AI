# Aarambh: AI Mental Wellness Companion 🌿

**"A Safe Space to Speak, in Your Own Language."**

---

## 🏆 Project Overview
**Aarambh** is a privacy-first, voice-enabled mental wellness assistant built specifically for Indian students. It bridges the gap between mental health support and exam stress using empathetic, culturally grounded AI.

### Key Differentiators
1.  **🇮🇳 Truly Indian Core**: Built on the open-source **Shunya (ASR)** and **Airavata (LLM)** stack.
2.  **🗣️ Voice-First & Bilingual**: Seamlessly switches between Hindi (Unicode) and English.
3.  **🛡️ Safety Protocol**: 2-Stage Crisis Detection (Keyword + DistilBERT) that triggers immediate national helpline support.
4.  **⚡ Offline-Capable**: PWA with IndexedDB caching for low-connectivity campuses.

---

## 🛠️ Tech Stack
*   **Frontend**: React, Vite, Tailwind CSS, Framer Motion (Mobile-First PWA)
*   **Backend**: FastAPI (Async Python 3.10)
*   **AI Models**:
    *   *LLM*: `ai4bharat/Airavata` (Quantized)
    *   *ASR*: `Shunya/Whisper-Indic`
    *   *Safety*: DistilBERT (Fine-tuned on suicide-risk dataset)
*   **Deployment**: Docker Compose / Render

---

## 🚀 How to Run (Demo)

### 1. Start the Brain (Backend)
```bash
cd backend
$env:DEMO_MODE="true"
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```
*API Docs: http://localhost:8000/docs*

### 2. Start the Interface (Frontend)
```bash
cd frontend
npm run dev
```
*App: http://localhost:5173*

---

## 🔮 Future Roadmap
*   **Vernacular Expansion**: Adding Tamil, Telugu, and Bengali support via Bhashini.
*   **Therapist Connect**: Uber-like matching with certified counselors.
*   **Bio-Feedback**: Integration with smartwatches to detect stress HRV.

---

*Built with ❤️ for Innerve Hackathon 2025*
