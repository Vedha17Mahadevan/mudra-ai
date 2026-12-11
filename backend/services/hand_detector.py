"""MediaPipe Hand Landmarker wrapper for live webcam frame inference."""

from __future__ import annotations

import math
from pathlib import Path
from typing import Dict, List, Optional, Sequence, Tuple

import cv2
import mediapipe as mp
import numpy as np
from mediapipe.tasks import python as mp_python
from mediapipe.tasks.python import vision

from services.one_euro_filter import LandmarkOneEuroFilter


def normalize_landmarks(coords: Sequence[Tuple[float, float, float]]) -> List[Tuple[float, float, float]]:
    """
    Exact wrist-centered, palm-size-normalized (x, y, z) transform
    matching scripts/extract_landmarks.py.
    """
    wx, wy, wz = coords[0]
    mx, my, mz = coords[9]
    palm_scale = math.sqrt((mx - wx) ** 2 + (my - wy) ** 2 + (mz - wz) ** 2)
    if palm_scale < 1e-6:
        palm_scale = 1.0
    return [
        ((x - wx) / palm_scale, (y - wy) / palm_scale, (z - wz) / palm_scale)
        for (x, y, z) in coords
    ]


class HandDetectorService:
    """Loads MediaPipe HandLandmarker once and detects hands from BGR/RGB frames."""

    def __init__(self, model_path: Path) -> None:
        if not model_path.exists():
            raise FileNotFoundError(f"MediaPipe model not found: {model_path}")
        base_options = mp_python.BaseOptions(model_asset_path=str(model_path))
        options = vision.HandLandmarkerOptions(
            base_options=base_options,
            num_hands=1,
            min_hand_detection_confidence=0.5,
        )
        self._detector = vision.HandLandmarker.create_from_options(options)
        self._smoother = LandmarkOneEuroFilter()

    def detect_from_bytes(self, image_bytes: bytes) -> Optional[Dict]:
        """Decode image bytes and return smoothed normalized landmarks + 2D overlay points."""
        np_arr = np.frombuffer(image_bytes, np.uint8)
        bgr = cv2.imdecode(np_arr, cv2.IMREAD_COLOR)
        if bgr is None:
            raise ValueError("Invalid image data")

        rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
        mp_image = mp.Image(image_format=mp.ImageFormat.SRGB, data=rgb)
        result = self._detector.detect(mp_image)

        if not result.hand_landmarks:
            self._smoother.reset()
            return None

        lms = result.hand_landmarks[0]
        smoothed_coords = self._smoother.filter_landmarks(lms)
        handedness = "Unknown"
        if result.handedness and len(result.handedness[0]) > 0:
            handedness = result.handedness[0][0].category_name

        return {
            "norm_coords": normalize_landmarks(smoothed_coords),
            "landmarks_2d": [{"x": round(x, 4), "y": round(y, 4)} for (x, y, _) in smoothed_coords],
            "handedness": handedness,
        }
