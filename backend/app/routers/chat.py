from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.ai_model import generate_response
from app.services.safety import check_crisis
from typing import Optional

router = APIRouter()

class ChatRequest(BaseModel):
    text: str
    language: str = "en"  # 'en' or 'hi'
    voice_enabled: bool = False

class ChatResponse(BaseModel):
    text: str
    is_crisis: bool
    audio_base64: Optional[str] = None
    crisis_details: Optional[dict] = None

@router.post("/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    # 1. Safety Check (DistilBERT + Keywords)
    safety_result = await check_crisis(request.text)
    if safety_result["is_crisis"]:
        return {
            "text": safety_result["message"],
            "is_crisis": True,
            "crisis_details": safety_result["resources"]
        }

    # 2. AI Generation (Airavata)
    try:
        response_text = await generate_response(request.text, request.language)
        
        # 3. TTS (Sarvam/Bhashini - Placeholder for Demo)
        audio_data = None
        # if request.voice_enabled:
        #     audio_data = await generate_speech(response_text, request.language)

        return {
            "text": response_text,
            "is_crisis": False
        }
    except Exception as e:
        print(f"Error: {e}")
        raise HTTPException(status_code=500, detail="AI Service Error")
