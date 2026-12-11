"""
Full Dataset MediaPipe Hand Landmark Extraction & Normalization (Phase 3).

Processes all 3,450 images in dataset/raw/kokul1984/ (2,400 Training, 1,050 Testing),
preserving the original split.

Outputs:
  - dataset/landmarks/training_landmarks.csv
  - dataset/landmarks/testing_landmarks.csv
  - dataset/landmarks/detection_summary.csv
  - docs/dataset_profile/landmark_sample_preview.png
"""

from __future__ import annotations

import csv
import math
from collections import defaultdict
from pathlib import Path
from typing import Dict, List, Tuple

import cv2
import matplotlib.pyplot as plt
import mediapipe as mp
from mediapipe.tasks import python as mp_python
from mediapipe.tasks.python import vision

PROJECT_ROOT = Path(__file__).resolve().parent.parent
DATASET_ROOT = PROJECT_ROOT / "dataset" / "raw" / "kokul1984"
MODEL_PATH = PROJECT_ROOT / "models" / "hand_landmarker.task"
LANDMARKS_DIR = PROJECT_ROOT / "dataset" / "landmarks"
DOCS_DIR = PROJECT_ROOT / "docs" / "dataset_profile"

IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".bmp", ".webp"}
FOCUS_CLASSES = {
    "24-Bhramara",
    "28-Mukula",
    "12-Katakamukha_1",
    "13-Katakamukha_2",
    "14-Katakamukha_3",
    "23-Chathura",
}


def normalize_landmarks(landmarks) -> List[Tuple[float, float, float]]:
    """Return wrist-centered, palm-size-normalized (x, y, z) coordinates."""
    wx, wy, wz = landmarks[0].x, landmarks[0].y, landmarks[0].z
    mx, my, mz = landmarks[9].x, landmarks[9].y, landmarks[9].z
    palm_scale = math.sqrt((mx - wx) ** 2 + (my - wy) ** 2 + (mz - wz) ** 2)
    if palm_scale < 1e-6:
        palm_scale = 1.0
    return [
        ((lm.x - wx) / palm_scale, (lm.y - wy) / palm_scale, (lm.z - wz) / palm_scale)
        for lm in landmarks
    ]


def build_landmark_header() -> List[str]:
    header = ["split", "class_name", "image_path", "handedness", "handedness_score"]
    for i in range(21):
        header.extend([f"raw_x_{i}", f"raw_y_{i}", f"raw_z_{i}"])
    for i in range(21):
        header.extend([f"norm_x_{i}", f"norm_y_{i}", f"norm_z_{i}"])
    return header


def main() -> None:
    LANDMARKS_DIR.mkdir(parents=True, exist_ok=True)
    DOCS_DIR.mkdir(parents=True, exist_ok=True)

    base_options = mp_python.BaseOptions(model_asset_path=str(MODEL_PATH))
    options = vision.HandLandmarkerOptions(
        base_options=base_options,
        num_hands=1,
        min_hand_detection_confidence=0.5,
    )
    detector = vision.HandLandmarker.create_from_options(options)

    summary_rows: List[List[object]] = []
    preview_images: Dict[str, object] = {}
    class_stats: Dict[Tuple[str, str], Dict[str, int]] = defaultdict(lambda: {"total": 0, "detected": 0})

    for split, out_name in (("Training", "training_landmarks.csv"), ("Testing", "testing_landmarks.csv")):
        split_dir = DATASET_ROOT / split
        out_csv = LANDMARKS_DIR / out_name
        landmark_rows: List[List[object]] = []

        for class_dir in sorted(split_dir.iterdir()):
            if not class_dir.is_dir():
                continue
            images = sorted([p for p in class_dir.iterdir() if p.suffix.lower() in IMAGE_EXTENSIONS])

            for img_path in images:
                rel_path = str(img_path.relative_to(DATASET_ROOT))
                class_stats[(split, class_dir.name)]["total"] += 1

                mp_image = mp.Image.create_from_file(str(img_path))
                result = detector.detect(mp_image)
                num_hands = len(result.hand_landmarks)

                if num_hands > 0:
                    class_stats[(split, class_dir.name)]["detected"] += 1
                    lms = result.hand_landmarks[0]
                    norm_lms = normalize_landmarks(lms)

                    handedness = "Unknown"
                    h_score = 0.0
                    if result.handedness and len(result.handedness[0]) > 0:
                        handedness = result.handedness[0][0].category_name
                        h_score = round(result.handedness[0][0].score, 4)

                    row: List[object] = [split, class_dir.name, rel_path, handedness, h_score]
                    for lm in lms:
                        row.extend([round(lm.x, 6), round(lm.y, 6), round(lm.z, 6)])
                    for nx, ny, nz in norm_lms:
                        row.extend([round(nx, 6), round(ny, 6), round(nz, 6)])
                    landmark_rows.append(row)

                    summary_rows.append([split, class_dir.name, rel_path, True, num_hands, handedness, "success"])

                    if class_dir.name in FOCUS_CLASSES and class_dir.name not in preview_images:
                        bgr = cv2.imread(str(img_path))
                        rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
                        h, w, _ = rgb.shape
                        for lm in lms:
                            cv2.circle(rgb, (int(lm.x * w), int(lm.y * h)), 7, (228, 169, 60), -1)
                        preview_images[class_dir.name] = rgb
                else:
                    summary_rows.append([split, class_dir.name, rel_path, False, 0, "None", "no_hand_detected"])

        with out_csv.open("w", newline="", encoding="utf-8") as f:
            writer = csv.writer(f)
            writer.writerow(build_landmark_header())
            writer.writerows(landmark_rows)

        print(f"Saved {len(landmark_rows)} landmark rows to {out_csv}")

    summary_csv = LANDMARKS_DIR / "detection_summary.csv"
    with summary_csv.open("w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(["split", "class_name", "image_path", "detected", "num_hands", "handedness", "status"])
        writer.writerows(summary_rows)
    print(f"Saved {len(summary_rows)} detection records to {summary_csv}")

    if preview_images:
        fig, axes = plt.subplots(2, 3, figsize=(10, 7))
        for ax, (cls_name, img) in zip(axes.flat, sorted(preview_images.items())):
            ax.imshow(img)
            ax.set_title(cls_name, fontsize=10)
            ax.axis("off")
        plt.suptitle("Annotated Landmarks — Challenging Mudra Classes", fontsize=12)
        plt.tight_layout()
        fig.savefig(DOCS_DIR / "landmark_sample_preview.png", dpi=150)
        plt.close(fig)

    print("\n--- SPLIT SUMMARY ---")
    for split in ("Training", "Testing"):
        tot = sum(v["total"] for (s, _), v in class_stats.items() if s == split)
        det = sum(v["detected"] for (s, _), v in class_stats.items() if s == split)
        pct = round((det / tot) * 100, 2) if tot else 0.0
        print(f"{split}: {det}/{tot} detected ({pct}%)")


if __name__ == "__main__":
    main()
