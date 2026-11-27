"""
KrishiSathi AI - FastAPI Backend
Entry point. Starts the FastAPI application, registers routes, and
configures CORS so the React frontend can call the API.
"""

import os
import io
import logging
from contextlib import asynccontextmanager
from typing import Optional

from fastapi import FastAPI, File, UploadFile, HTTPException, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from dotenv import load_dotenv

from predict import load_model, predict_disease
from recommendations import generate_recommendation

# ── Environment & logging ─────────────────────────────────────────────────────
load_dotenv()
logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
logger = logging.getLogger(__name__)

# ── Allowed image MIME types ───────────────────────────────────────────────────
ALLOWED_CONTENT_TYPES = {"image/jpeg", "image/png", "image/webp", "image/gif"}
MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024  # 10 MB


# ── Application lifespan (loads model once at startup) ────────────────────────
@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Loading image-classification model …")
    try:
        load_model()
        logger.info("Model loaded successfully.")
    except Exception as exc:
        logger.error("Failed to load model: %s", exc)
        # App still starts; predict endpoint will return a clear error.
    yield
    logger.info("KrishiSathi AI backend shutting down.")


# ── FastAPI app ────────────────────────────────────────────────────────────────
app = FastAPI(
    title="KrishiSathi AI",
    description="Multilingual Crop Disease Management Recommendation API",
    version="1.0.0",
    lifespan=lifespan,
)

# Allow requests from the React dev server and any localhost port
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:3000",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Request / Response models ──────────────────────────────────────────────────
class Prediction(BaseModel):
    label: str
    score: float


class PredictResponse(BaseModel):
    predictions: list[Prediction]
    model_id: str
    disclaimer: str


class RecommendationRequest(BaseModel):
    predictions: list[Prediction]
    language: str = "en"   # "en" | "kn" | "hi"


class RecommendationResponse(BaseModel):
    recommendation: str
    language: str
    source: str            # "gemini" | "fallback"


# ── Endpoints ─────────────────────────────────────────────────────────────────

@app.get("/health", summary="Health check")
async def health():
    """Returns 200 OK when the backend is running."""
    return {"status": "ok", "service": "KrishiSathi AI Backend"}


@app.post("/predict", response_model=PredictResponse, summary="Predict crop disease from image")
async def predict(file: UploadFile = File(...)):
    """
    Accepts a plant-leaf image and returns the top-3 classification predictions.
    - File must be JPEG, PNG, WebP, or GIF.
    - Maximum file size: 10 MB.
    """
    # Validate MIME type
    if file.content_type not in ALLOWED_CONTENT_TYPES:
        raise HTTPException(
            status_code=422,
            detail=f"Invalid file type '{file.content_type}'. Please upload a JPEG, PNG, or WebP image.",
        )

    # Read file and check size
    contents = await file.read()
    if len(contents) > MAX_FILE_SIZE_BYTES:
        raise HTTPException(
            status_code=413,
            detail="File too large. Maximum allowed size is 10 MB.",
        )

    try:
        predictions = predict_disease(contents)
    except RuntimeError as exc:
        raise HTTPException(status_code=503, detail=str(exc))
    except Exception as exc:
        logger.exception("Unexpected error during prediction")
        raise HTTPException(status_code=500, detail="Prediction failed. Please try again.")

    return PredictResponse(
        predictions=[Prediction(label=p["label"], score=round(p["score"], 4)) for p in predictions],
        model_id=os.getenv("MODEL_ID", "neghani/plantvillage-resnet18"),
        disclaimer=(
            "These are model-generated possibilities, not guaranteed diagnoses. "
            "The model was trained on controlled PlantVillage dataset images and may "
            "perform differently on real farm photographs. Always consult a certified "
            "agricultural expert for confirmed diagnosis and treatment."
        ),
    )


@app.post("/recommendations", response_model=RecommendationResponse, summary="Generate disease recommendations")
async def recommendations(request: RecommendationRequest):
    """
    Accepts the top predictions from /predict and a language code,
    then returns a structured disease explanation and management guidance.
    Language codes: 'en' (English), 'kn' (Kannada), 'hi' (Hindi).
    """
    supported_languages = {"en", "kn", "hi"}
    if request.language not in supported_languages:
        raise HTTPException(
            status_code=422,
            detail=f"Unsupported language '{request.language}'. Supported: {sorted(supported_languages)}",
        )

    if not request.predictions:
        raise HTTPException(status_code=422, detail="No predictions provided.")

    try:
        result = generate_recommendation(
            predictions=[p.dict() for p in request.predictions],
            language=request.language,
        )
    except Exception as exc:
        logger.exception("Recommendation generation failed")
        raise HTTPException(status_code=500, detail="Recommendation generation failed. Please try again.")

    return RecommendationResponse(**result)


# ── Dev runner ────────────────────────────────────────────────────────────────
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
