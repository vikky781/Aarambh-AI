import os

# Crisis Keywords (Fallback)
CRISIS_KEYWORDS = [
    "suicide", "kill myself", "end it", "want to die", 
    "mar jaana", "khatam karna", "nahi jeena"
]

HELPLINES = {
    "Vandrevala Foundation": "9999 666 555",
    "iCall": "91529 87821"
}

async def check_crisis(text: str) -> dict:
    text_lower = text.lower()
    
    # 1. Keyword Check (Fast)
    for kw in CRISIS_KEYWORDS:
        if kw in text_lower:
            return {
                "is_crisis": True,
                "message": "You are not alone. Help is available immediately.",
                "resources": HELPLINES
            }
            
    # 2. Classifier Check (DistilBERT - Simulated for Demo)
    # In production: Load fine-tuned DistilBERT here
    # model = load_model("models/suicide-risk-distilbert")
    # risk_score = model.predict(text)
    
    return {"is_crisis": False}
