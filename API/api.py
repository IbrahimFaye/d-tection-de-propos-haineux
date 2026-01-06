from fastapi import FastAPI
from pydantic import BaseModel
from transformers import CamembertForSequenceClassification, CamembertTokenizer
import torch
from fastapi.middleware.cors import CORSMiddleware



# =====================
# Chargement du modèle
# =====================
MODEL_PATH = "hate_speech_camembert"

tokenizer = CamembertTokenizer.from_pretrained(MODEL_PATH)
model = CamembertForSequenceClassification.from_pretrained(MODEL_PATH)
model.eval()

app = FastAPI(title="Hate Speech Detection API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# =====================
# Schéma d'entrée
# =====================
class TextRequest(BaseModel):
    text: str

# =====================
# Endpoint principal
# =====================
@app.post("/predict")
def predict(req: TextRequest):
    inputs = tokenizer(
        req.text,
        return_tensors="pt",
        truncation=True,
        padding=True,
        max_length=128
    )

    with torch.no_grad():
        outputs = model(**inputs)
        probs = outputs.logits.softmax(dim=1)[0]
        label_id = torch.argmax(probs).item()

    return {
        "label": "hate" if label_id == 1 else "neutral",
        "confidence": float(probs[1])
    }

# =====================
# Endpoint santé
# =====================
@app.get("/")
def health():
    return {"status": "API running"}
