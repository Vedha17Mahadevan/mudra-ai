"""SVM Mudra Predictor reusing the exact 87-feature pipeline."""

from __future__ import annotations

import sys
from pathlib import Path
from typing import Dict, List, Sequence, Tuple

import joblib

PROJECT_ROOT = Path(__file__).resolve().parent.parent.parent
SCRIPTS_DIR = PROJECT_ROOT / "scripts"
if str(SCRIPTS_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPTS_DIR))

from feature_engineering import extract_features_from_normalized  # noqa: E402


class MudraPredictorService:
    """Loads the trained SVM model once and returns top-3 class probabilities."""

    def __init__(self, model_path: Path) -> None:
        if not model_path.exists():
            raise FileNotFoundError(f"Trained SVM model not found: {model_path}")
        self._model = joblib.load(model_path)
        self._classes: List[str] = list(self._model.classes_)

    def predict(self, norm_coords: Sequence[Tuple[float, float, float]]) -> Dict:
        features = extract_features_from_normalized(norm_coords).reshape(1, -1)
        probs = self._model.predict_proba(features)[0]
        sorted_indices = probs.argsort()[::-1]

        all_predictions = [
            {"class_name": self._classes[idx], "confidence": round(float(probs[idx]), 4)}
            for idx in sorted_indices
        ]
        return {
            "predicted_class": all_predictions[0]["class_name"],
            "confidence": all_predictions[0]["confidence"],
            "top_3": all_predictions[:3],
            "all_predictions": all_predictions,
        }
