"""
Dataset Profiling Script for the Kokul1984 Bharatanatyam Asamyutha Hasta Dataset.

Performs read-only inspection and generates:
  - docs/dataset_profile/dataset_summary.md
  - docs/dataset_profile/dataset_statistics.csv
  - docs/dataset_profile/class_distribution.png
  - docs/dataset_profile/sample_grid.png
  - docs/dataset_profile/resolution_distribution.png

Does NOT preprocess, resize, augment, train, or generate landmarks.
"""

from __future__ import annotations

import csv
import hashlib
import math
import statistics
from collections import Counter, defaultdict
from dataclasses import dataclass
from pathlib import Path
from typing import Dict, List, Optional, Tuple

import matplotlib.pyplot as plt
from PIL import Image, UnidentifiedImageError

# ---------------------------------------------------------------------------
# Configuration
# ---------------------------------------------------------------------------
PROJECT_ROOT = Path(__file__).resolve().parent.parent
DATASET_ROOT = PROJECT_ROOT / "dataset" / "raw" / "kokul1984"
OUTPUT_DIR = PROJECT_ROOT / "docs" / "dataset_profile"

IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".bmp", ".webp", ".tiff"}
SPLITS = ("Training", "Testing")


@dataclass
class ImageRecord:
    split: str
    class_name: str
    path: Path
    file_format: str
    width: Optional[int]
    height: Optional[int]
    corrupted: bool
    md5_hash: Optional[str]


# ---------------------------------------------------------------------------
# Discovery & Inspection
# ---------------------------------------------------------------------------
def compute_md5(file_path: Path, chunk_size: int = 8192) -> str:
    """Compute MD5 hash of a file for duplicate detection."""
    hasher = hashlib.md5()
    with file_path.open("rb") as f:
        while chunk := f.read(chunk_size):
            hasher.update(chunk)
    return hasher.hexdigest()


def inspect_image(split: str, class_name: str, path: Path) -> ImageRecord:
    """Read image metadata without modifying or resizing the file."""
    ext = path.suffix.lower().lstrip(".") or "unknown"
    try:
        with Image.open(path) as img:
            img.verify()
        with Image.open(path) as img:
            width, height = img.size
            fmt = (img.format or ext).upper()
        md5_hash = compute_md5(path)
        return ImageRecord(
            split=split,
            class_name=class_name,
            path=path,
            file_format=fmt,
            width=width,
            height=height,
            corrupted=False,
            md5_hash=md5_hash,
        )
    except (UnidentifiedImageError, OSError, ValueError):
        return ImageRecord(
            split=split,
            class_name=class_name,
            path=path,
            file_format=ext.upper(),
            width=None,
            height=None,
            corrupted=True,
            md5_hash=None,
        )


def scan_dataset(dataset_root: Path) -> Tuple[List[ImageRecord], List[str], List[str]]:
    """Scan Training/ and Testing/ folders and return records, missing items, and hierarchy lines."""
    records: List[ImageRecord] = []
    missing_notes: List[str] = []
    hierarchy_lines: List[str] = [f"{dataset_root.name}/"]

    if not dataset_root.exists():
        raise FileNotFoundError(f"Dataset directory not found: {dataset_root}")

    for split in SPLITS:
        split_dir = dataset_root / split
        if not split_dir.exists():
            missing_notes.append(f"Missing expected split directory: {split_dir}")
            continue

        hierarchy_lines.append(f"├── {split}/")
        class_dirs = sorted([d for d in split_dir.iterdir() if d.is_dir()], key=lambda p: p.name.lower())
        if not class_dirs:
            missing_notes.append(f"No class subdirectories found in {split_dir}")

        for idx, class_dir in enumerate(class_dirs):
            connector = "└──" if idx == len(class_dirs) - 1 else "├──"
            image_files = sorted(
                [p for p in class_dir.iterdir() if p.is_file() and p.suffix.lower() in IMAGE_EXTENSIONS]
            )
            hierarchy_lines.append(f"│   {connector} {class_dir.name}/ ({len(image_files)} images)")

            if not image_files:
                missing_notes.append(f"Empty class folder: {split}/{class_dir.name}")

            for img_path in image_files:
                records.append(inspect_image(split, class_dir.name, img_path))

    return records, missing_notes, hierarchy_lines


# ---------------------------------------------------------------------------
# Analysis & Reporting
# ---------------------------------------------------------------------------
def analyze_records(records: List[ImageRecord]) -> dict:
    """Compute summary statistics from inspected image records."""
    valid = [r for r in records if not r.corrupted]
    corrupted = [r for r in records if r.corrupted]

    classes = sorted({r.class_name for r in records}, key=str.lower)
    split_counts = Counter(r.split for r in records)
    format_counts = Counter(r.file_format for r in valid)

    class_split_counts: Dict[str, Dict[str, int]] = defaultdict(lambda: {"Training": 0, "Testing": 0})
    for r in records:
        class_split_counts[r.class_name][r.split] += 1

    widths = [r.width for r in valid if r.width is not None]
    heights = [r.height for r in valid if r.height is not None]
    resolutions = Counter((r.width, r.height) for r in valid if r.width and r.height)

    # Duplicate detection via MD5
    hash_map: Dict[str, List[Path]] = defaultdict(list)
    for r in valid:
        if r.md5_hash:
            hash_map[r.md5_hash].append(r.path)
    duplicates = {h: paths for h, paths in hash_map.items() if len(paths) > 1}

    total_per_class = {c: class_split_counts[c]["Training"] + class_split_counts[c]["Testing"] for c in classes}
    counts_list = list(total_per_class.values())
    min_count = min(counts_list) if counts_list else 0
    max_count = max(counts_list) if counts_list else 0
    imbalance_ratio = round(max_count / min_count, 2) if min_count > 0 else float("inf")

    return {
        "total_images": len(records),
        "valid_images": len(valid),
        "corrupted_images": corrupted,
        "num_classes": len(classes),
        "classes": classes,
        "split_counts": dict(split_counts),
        "format_counts": dict(format_counts),
        "class_split_counts": dict(class_split_counts),
        "total_per_class": total_per_class,
        "min_class_count": min_count,
        "max_class_count": max_count,
        "imbalance_ratio": imbalance_ratio,
        "avg_width": round(statistics.mean(widths), 2) if widths else 0.0,
        "avg_height": round(statistics.mean(heights), 2) if heights else 0.0,
        "min_width": min(widths) if widths else 0,
        "max_width": max(widths) if widths else 0,
        "min_height": min(heights) if heights else 0,
        "max_height": max(heights) if heights else 0,
        "top_resolutions": resolutions.most_common(10),
        "duplicates": duplicates,
    }


def save_csv(stats: dict, output_path: Path) -> None:
    """Save per-class statistics to CSV."""
    with output_path.open("w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(["Class", "Training", "Testing", "Total"])
        for cls in stats["classes"]:
            tr = stats["class_split_counts"][cls]["Training"]
            te = stats["class_split_counts"][cls]["Testing"]
            writer.writerow([cls, tr, te, tr + te])


def plot_class_distribution(stats: dict, output_path: Path) -> None:
    """Generate a horizontal bar chart of Training vs Testing counts per class."""
    classes = stats["classes"]
    train_counts = [stats["class_split_counts"][c]["Training"] for c in classes]
    test_counts = [stats["class_split_counts"][c]["Testing"] for c in classes]

    fig, ax = plt.subplots(figsize=(11, max(6, len(classes) * 0.32)))
    y = range(len(classes))
    ax.barh(y, train_counts, label="Training", color="#23314A")
    ax.barh(y, test_counts, left=train_counts, label="Testing", color="#E4A93C")

    ax.set_yticks(list(y))
    ax.set_yticklabels(classes, fontsize=9)
    ax.invert_yaxis()
    ax.set_xlabel("Number of Images")
    ax.set_title("Kokul1984 Dataset — Class Distribution (Training vs Testing)")
    ax.legend()
    plt.tight_layout()
    fig.savefig(output_path, dpi=150)
    plt.close(fig)


def plot_resolution_distribution(records: List[ImageRecord], output_path: Path) -> None:
    """Generate a scatter plot of image widths vs heights."""
    valid = [r for r in records if not r.corrupted and r.width and r.height]
    widths = [r.width for r in valid]
    heights = [r.height for r in valid]

    fig, ax = plt.subplots(figsize=(8, 6))
    ax.scatter(widths, heights, alpha=0.35, s=14, color="#23314A", edgecolors="none")
    ax.set_xlabel("Width (px)")
    ax.set_ylabel("Height (px)")
    ax.set_title("Image Resolution Distribution")
    ax.grid(True, linestyle="--", alpha=0.3)
    plt.tight_layout()
    fig.savefig(output_path, dpi=150)
    plt.close(fig)


def plot_sample_grid(records: List[ImageRecord], classes: List[str], output_path: Path) -> None:
    """Generate a grid showing one sample image from each mudra class."""
    if not classes:
        return

    cols = 7
    rows = math.ceil(len(classes) / cols)
    fig, axes = plt.subplots(rows, cols, figsize=(cols * 2.2, rows * 2.4))
    axes_flat = axes.flat if hasattr(axes, "flat") else [axes]

    first_per_class: Dict[str, Path] = {}
    for r in records:
        if not r.corrupted and r.class_name not in first_per_class:
            first_per_class[r.class_name] = r.path

    for idx, ax in enumerate(axes_flat):
        ax.axis("off")
        if idx < len(classes):
            cls = classes[idx]
            img_path = first_per_class.get(cls)
            if img_path:
                try:
                    with Image.open(img_path) as img:
                        ax.imshow(img.convert("RGB"))
                except OSError:
                    pass
            ax.set_title(cls, fontsize=8, pad=4)

    plt.suptitle("Sample Image per Mudra Class", fontsize=12, y=1.01)
    plt.tight_layout()
    fig.savefig(output_path, dpi=150, bbox_inches="tight")
    plt.close(fig)


def save_markdown_report(
    stats: dict,
    missing_notes: List[str],
    hierarchy_lines: List[str],
    output_path: Path,
) -> None:
    """Write a comprehensive Markdown summary report."""
    usable = stats["valid_images"] > 0 and len(stats["corrupted_images"]) == 0
    balanced = stats["imbalance_ratio"] <= 1.5

    lines = [
        "# Kokul1984 Bharatanatyam Asamyutha Hasta — Dataset Profile",
        "",
        "## Executive Assessment",
        f"- **Usable:** {'Yes' if usable else 'Needs attention (corrupted or missing files)'}",
        f"- **Balanced:** {'Yes' if balanced else 'Imbalanced'} (max/min class ratio: `{stats['imbalance_ratio']}`)",
        f"- **Cleaning Required:** {'Yes' if (stats['corrupted_images'] or stats['duplicates']) else 'No'}",
        "",
        "## Overview",
        f"- **Number of Mudra Classes:** {stats['num_classes']}",
        f"- **Total Images:** {stats['total_images']} (Valid: {stats['valid_images']}, Corrupted: {len(stats['corrupted_images'])})",
        f"- **Training / Testing Split:** {stats['split_counts'].get('Training', 0)} / {stats['split_counts'].get('Testing', 0)}",
        f"- **File Formats:** {stats['format_counts']}",
        f"- **Duplicate Image Groups (MD5):** {len(stats['duplicates'])}",
        "",
        "## Image Resolution Statistics",
        f"- **Average Dimensions:** {stats['avg_width']} × {stats['avg_height']} px",
        f"- **Width Range:** {stats['min_width']} – {stats['max_width']} px",
        f"- **Height Range:** {stats['min_height']} – {stats['max_height']} px",
        "",
        "## Class Breakdown",
        "| Class | Training | Testing | Total |",
        "| --- | ---: | ---: | ---: |",
    ]

    for cls in stats["classes"]:
        tr = stats["class_split_counts"][cls]["Training"]
        te = stats["class_split_counts"][cls]["Testing"]
        lines.append(f"| {cls} | {tr} | {te} | {tr + te} |")

    if missing_notes:
        lines.extend(["", "## Missing Files / Warnings"])
        lines.extend([f"- {note}" for note in missing_notes])

    lines.extend(["", "## Folder Hierarchy", "```text", *hierarchy_lines, "```", ""])
    output_path.write_text("\n".join(lines), encoding="utf-8")


def print_terminal_summary(stats: dict, output_dir: Path) -> None:
    """Print a clean, readable summary to stdout."""
    print("\n" + "=" * 60)
    print("MUDRA — KOKUL1984 DATASET PROFILE")
    print("=" * 60)
    print(f"Classes          : {stats['num_classes']}")
    print(f"Total Images     : {stats['total_images']} (Valid: {stats['valid_images']}, Corrupted: {len(stats['corrupted_images'])})")
    print(f"Train / Test     : {stats['split_counts'].get('Training', 0)} / {stats['split_counts'].get('Testing', 0)}")
    print(f"Avg Resolution   : {stats['avg_width']} x {stats['avg_height']} px")
    print(f"Formats          : {stats['format_counts']}")
    print(f"Duplicate Groups : {len(stats['duplicates'])}")
    print(f"Imbalance Ratio  : {stats['imbalance_ratio']} (min={stats['min_class_count']}, max={stats['max_class_count']})")
    print(f"Reports saved to : {output_dir}")
    print("=" * 60 + "\n")


# ---------------------------------------------------------------------------
# Entry Point
# ---------------------------------------------------------------------------
def main() -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

    records, missing_notes, hierarchy_lines = scan_dataset(DATASET_ROOT)
    stats = analyze_records(records)

    save_csv(stats, OUTPUT_DIR / "dataset_statistics.csv")
    plot_class_distribution(stats, OUTPUT_DIR / "class_distribution.png")
    plot_resolution_distribution(records, OUTPUT_DIR / "resolution_distribution.png")
    plot_sample_grid(records, stats["classes"], OUTPUT_DIR / "sample_grid.png")
    save_markdown_report(stats, missing_notes, hierarchy_lines, OUTPUT_DIR / "dataset_summary.md")

    print_terminal_summary(stats, OUTPUT_DIR)


if __name__ == "__main__":
    main()
