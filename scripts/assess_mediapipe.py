"""
MediaPipe Hand Landmarker Compatibility Assessment for Kokul1984 Dataset.

Tests MediaPipe Hand Landmarker on representative samples from both Training
and Testing across all 30 classes.

Outputs:
  - docs/dataset_profile/mediapipe_detection_report.csv
  - docs/dataset_profile/mediapipe_sample_preview.png

Requirements:
  pip install mediapipe opencv-python matplotlib
  Download hand_landmarker.task from MediaPipe Solutions and place in models/hand_landmarker.task
"""

from __future__ import annotations

import csv
import math
from pathlib import Path
from typing import Dict, List

import cv2
import matplotlib.pyplot as plt
import mediapipe as mp
from mediapipe.tasks import python as mp_python
from mediapipe.tasks.python import vision

PROJECT_ROOT = Path(__file__).resolve().parent.parent
DATASET_ROOT = PROJECT_ROOT / "dataset" / "raw" / "kokul1984"
MODEL_PATH = PROJECT_ROOT / "models" / "hand_landmarker.task"
OUTPUT_CSV = PROJECT_ROOT / "docs" / "dataset_profile" / "mediapipe_detection_report.csv"
OUTPUT_PNG = PROJECT_ROOT / "docs" / "dataset_profile" / "mediapipe_sample_preview.png"

SAMPLES_PER_SPLIT = 5  # 5 Training + 5 Testing = 10 per class (300 total)


def main() -> None:
    if not MODEL_PATH.exists():
        raise FileNotFoundError(
            f"Missing MediaPipe model asset: {MODEL_PATH}\n"
            "Download hand_landmarker.task from Google MediaPipe Solutions."
        )

    OUTPUT_CSV.parent.mkdir(parents=True, exist_ok=True)
    base_options = mp_python.BaseOptions(model_asset_path=str(MODEL_PATH))
    options = vision.HandLandmarkerOptions(
        base_options=base_options,
        num_hands=1,
        min_hand_detection_confidence=0.5,
    )
    detector = vision.HandLandmarker.create_from_options(options)

    rows: List[List[object]] = []
    preview_images: Dict[str, object] = {}

    for split in ("Training", "Testing"):
        split_dir = DATASET_ROOT / split
        for class_dir in sorted(split_dir.iterdir()):
            if not class_dir.is_dir():
                continue
            images = sorted(class_dir.glob("*.jpg"))[:SAMPLES_PER_SPLIT]
            detected = 0
            for idx, img_path in enumerate(images):
                mp_image = mp.Image.create_from_file(str(img_path))
                result = detector.detect(mp_image)
                if result.hand_landmarks:
                    detected += 1
                    if idx == 0 and class_dir.name not in preview_images:
                        bgr = cv2.imread(str(img_path))
                        rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
                        h, w, _ = rgb.shape
                        for lm in result.hand_landmarks[0]:
                            cv2.circle(rgb, (int(lm.x * w), int(lm.y * h)), 6, (228, 169, 60), -1)
                        preview_images[class_dir.name] = rgb
            rate = round((detected / len(images)) * 100, 1) if images else 0.0
            rows.append([split, class_dir.name, len(images), detected, rate])

    with OUTPUT_CSV.open("w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(["split", "class_name", "samples_tested", "hands_detected", "detection_rate_pct"])
        writer.writerows(rows)

    cols = 6
    grid_rows = math.ceil(len(preview_images) / cols) or 1
    fig, axes = plt.subplots(grid_rows, cols, figsize=(cols * 2.5, grid_rows * 2.5))
    for ax, (cls_name, img) in zip(axes.flat, preview_images.items()):
        ax.imshow(img)
        ax.set_title(cls_name, fontsize=8)
        ax.axis("off")
    plt.tight_layout()
    fig.savefig(OUTPUT_PNG, dpi=150)
    plt.close(fig)
    print(f"Saved MediaPipe report to {OUTPUT_CSV} and preview to {OUTPUT_PNG}")


if __name__ == "__main__":
    main()
