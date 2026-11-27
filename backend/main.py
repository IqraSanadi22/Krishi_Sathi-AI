"""
KrishiSathi AI - FastAPI Backend
Entry point. Starts the FastAPI application, registers routes, and
configures CORS so the React frontend can call the API.
"""

import logging
import os
from contextlib import asynccontextmanager

from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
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
DEFAULT_CORS_ORIGINS = ("http://localhost:5173", "http://127.0.0.1:5173")


def parse_cors_origins(configured_origins: str | None = None) -> list[str]:
    """Parse a comma-separated CORS origin list, defaulting to local development."""
    if configured_origins is None:
        configured_origins = os.getenv("CORS_ORIGINS", "")

    if not configured_origins.strip():
        return list(DEFAULT_CORS_ORIGINS)

    return list(dict.fromkeys(
        origin.strip().rstrip("/")
        for origin in configured_origins.split(",")
        if origin.strip()
    ))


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

# Set CORS_ORIGINS to a comma-separated list of deployed frontend origins.
app.add_middleware(
    CORSMiddleware,
    allow_origins=parse_cors_origins(),
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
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
    # MIME type is only a hint; predict_disease also validates the actual image bytes.
    content_type = (file.content_type or "").split(";", maxsplit=1)[0].strip().lower()
    if content_type and content_type not in ALLOWED_CONTENT_TYPES:
        raise HTTPException(
            status_code=422,
            detail="Invalid file type. Please upload a JPEG, PNG, WebP, or GIF image.",
        )

    # Read at most one byte over the limit so oversized uploads aren't buffered in full.
    contents = await file.read(MAX_FILE_SIZE_BYTES + 1)
    if len(contents) > MAX_FILE_SIZE_BYTES:
        raise HTTPException(
            status_code=413,
            detail="File too large. Maximum allowed size is 10 MB.",
        )

    try:
        predictions = predict_disease(contents)
    except ValueError:
        raise HTTPException(
            status_code=422,
            detail="Invalid or unreadable image. Please upload a valid JPEG, PNG, WebP, or GIF image.",
        )
    except RuntimeError as exc:
        logger.warning("Prediction model unavailable: %s", type(exc).__name__)
        raise HTTPException(
            status_code=503,
            detail="The prediction model is temporarily unavailable. Please try again later.",
        )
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
