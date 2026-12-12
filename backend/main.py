"""FastAPI backend for Mudra Real-Time Webcam Recognition Playground."""

from __future__ import annotations

import os
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware

from services.hand_detector import HandDetectorService
from services.mudra_predictor import MudraPredictorService

PROJECT_ROOT = Path(__file__).resolve().parent.parent
MEDIAPIPE_MODEL = PROJECT_ROOT / "models" / "hand_landmarker.task"
SVM_MODEL = PROJECT_ROOT / "models" / "svm_model.joblib"

services: dict = {}


@asynccontextmanager
async def lifespan(app: FastAPI):
    services["detector"] = HandDetectorService(MEDIAPIPE_MODEL)
    services["predictor"] = MudraPredictorService(SVM_MODEL)
    yield
    services.clear()


app = FastAPI(title="Mudra Recognition API", version="0.1.0", lifespan=lifespan)

allowed_origins = [
    origin.strip()
    for origin in os.getenv("ALLOWED_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173").split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://aimudra.netlify.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "detector_loaded": "detector" in services,
        "predictor_loaded": "predictor" in services,
    }


@app.post("/predict")
async def predict_mudra(file: UploadFile = File(...)):
    if "detector" not in services or "predictor" not in services:
        raise HTTPException(status_code=503, detail="Models are not loaded.")

    image_bytes = await file.read()
    if not image_bytes:
        raise HTTPException(status_code=400, detail="Empty image payload.")

    try:
        detection = services["detector"].detect_from_bytes(image_bytes)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    if detection is None:
        return {
            "hand_detected": False,
            "handedness": None,
            "landmarks": [],
            "predicted_class": None,
            "confidence": 0.0,
            "top_3": [],
            "all_predictions": [],
        }

    prediction = services["predictor"].predict(detection["norm_coords"])
    return {
        "hand_detected": True,
        "handedness": detection["handedness"],
        "landmarks": detection["landmarks_2d"],
        **prediction,
    }
