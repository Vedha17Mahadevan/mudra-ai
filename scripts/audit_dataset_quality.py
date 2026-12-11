"""
Perceptual Hash (pHash) & Near-Duplicate Audit Script for Kokul1984 Dataset.

Checks for:
  1. Near-duplicate images within Training and Testing splits.
  2. Cross-split leakage (similar images occurring across Training and Testing).

Outputs:
  - docs/dataset_profile/near_duplicate_report.csv

Requirements:
  pip install pillow imagehash
"""

from __future__ import annotations

import csv
from pathlib import Path
from typing import List, Tuple

import imagehash
from PIL import Image

PROJECT_ROOT = Path(__file__).resolve().parent.parent
DATASET_ROOT = PROJECT_ROOT / "dataset" / "raw" / "kokul1984"
OUTPUT_CSV = PROJECT_ROOT / "docs" / "dataset_profile" / "near_duplicate_report.csv"

IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".bmp", ".webp"}
HAMMING_THRESHOLD = 6  # <= 6 bits difference out of 64-bit pHash indicates near-duplicate


def collect_hashes(split: str) -> List[Tuple[str, str, Path, imagehash.ImageHash]]:
    """Compute 64-bit perceptual hashes for all images in a split."""
    records = []
    split_dir = DATASET_ROOT / split
    if not split_dir.exists():
        return records

    for class_dir in sorted(split_dir.iterdir()):
        if not class_dir.is_dir():
            continue
        for img_path in sorted(class_dir.iterdir()):
            if img_path.suffix.lower() in IMAGE_EXTENSIONS:
                with Image.open(img_path) as img:
                    phash = imagehash.phash(img.convert("RGB"))
                records.append((split, class_dir.name, img_path, phash))
    return records


def main() -> None:
    OUTPUT_CSV.parent.mkdir(parents=True, exist_ok=True)
    train_records = collect_hashes("Training")
    test_records = collect_hashes("Testing")
    all_records = train_records + test_records

    matches = []
    for i in range(len(all_records)):
        s1, c1, p1, h1 = all_records[i]
        for j in range(i + 1, len(all_records)):
            s2, c2, p2, h2 = all_records[j]
            dist = h1 - h2
            if dist <= HAMMING_THRESHOLD:
                scope = "cross_split" if s1 != s2 else f"within_{s1.lower()}"
                matches.append([scope, c1, str(p1.relative_to(DATASET_ROOT)), c2, str(p2.relative_to(DATASET_ROOT)), dist])

    with OUTPUT_CSV.open("w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(["scope", "class_1", "image_1", "class_2", "image_2", "hamming_distance"])
        writer.writerows(matches)

    print(f"Scanned {len(all_records)} images. Found {len(matches)} near-duplicate pairs (threshold <= {HAMMING_THRESHOLD}).")
    print(f"Saved report to: {OUTPUT_CSV}")


if __name__ == "__main__":
    main()
