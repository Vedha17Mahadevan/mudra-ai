"""
Train and Evaluate Landmark-Based Mudra Classifiers (Phase 4).

Trains Random Forest, SVM (RBF), and KNN on dataset/landmarks/training_landmarks.csv
and evaluates strictly on dataset/landmarks/testing_landmarks.csv.

Outputs:
  - models/random_forest_model.joblib
  - models/svm_model.joblib
  - models/knn_model.joblib
  - docs/model_evaluation/classification_report.csv
  - docs/model_evaluation/per_class_accuracy.csv
  - docs/model_evaluation/confusion_matrix.png
"""

from __future__ import annotations

import csv
from pathlib import Path
from typing import Dict, List, Tuple

import joblib
import matplotlib.pyplot as plt
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix,
    f1_score,
    precision_score,
    recall_score,
)
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC

from feature_engineering import extract_features_from_normalized

PROJECT_ROOT = Path(__file__).resolve().parent.parent
TRAIN_CSV = PROJECT_ROOT / "dataset" / "landmarks" / "training_landmarks.csv"
TEST_CSV = PROJECT_ROOT / "dataset" / "landmarks" / "testing_landmarks.csv"
MODELS_DIR = PROJECT_ROOT / "models"
EVAL_DIR = PROJECT_ROOT / "docs" / "model_evaluation"

RANDOM_SEED = 42


def load_and_featurize(csv_path: Path) -> Tuple[np.ndarray, np.ndarray]:
    """Load landmark CSV, validate, and compute 87-D feature matrix."""
    df = pd.read_csv(csv_path)
    norm_cols = []
    for i in range(21):
        norm_cols.extend([f"norm_x_{i}", f"norm_y_{i}", f"norm_z_{i}"])

    if df[norm_cols].isna().any().any():
        raise ValueError(f"Missing/NaN landmark values detected in {csv_path}")

    coords_flat = df[norm_cols].to_numpy(dtype=np.float32)
    features = []
    for row in coords_flat:
        pts = [(row[i * 3], row[i * 3 + 1], row[i * 3 + 2]) for i in range(21)]
        features.append(extract_features_from_normalized(pts))

    X = np.vstack(features)
    y = df["class_name"].to_numpy()
    return X, y


def plot_confusion_matrix(cm: np.ndarray, classes: List[str], model_name: str, out_path: Path) -> None:
    fig, ax = plt.subplots(figsize=(13, 11))
    im = ax.imshow(cm, interpolation="nearest", cmap="Blues")
    ax.figure.colorbar(im, ax=ax, fraction=0.046, pad=0.04)
    ax.set(
        xticks=np.arange(len(classes)),
        yticks=np.arange(len(classes)),
        xticklabels=classes,
        yticklabels=classes,
        title=f"Confusion Matrix — {model_name} (Testing Set)",
        ylabel="True Label",
        xlabel="Predicted Label",
    )
    plt.setp(ax.get_xticklabels(), rotation=45, ha="right", rotation_mode="anchor", fontsize=8)
    plt.setp(ax.get_yticklabels(), fontsize=8)
    plt.tight_layout()
    fig.savefig(out_path, dpi=150)
    plt.close(fig)


def main() -> None:
    MODELS_DIR.mkdir(parents=True, exist_ok=True)
    EVAL_DIR.mkdir(parents=True, exist_ok=True)

    X_train, y_train = load_and_featurize(TRAIN_CSV)
    X_test, y_test = load_and_featurize(TEST_CSV)
    classes = sorted(np.unique(y_train).tolist())

    print(f"Training samples: {X_train.shape[0]}, Features: {X_train.shape[1]}, Classes: {len(classes)}")
    print(f"Testing samples : {X_test.shape[0]}")

    models = {
        "Random Forest": (
            RandomForestClassifier(n_estimators=200, random_state=RANDOM_SEED, n_jobs=-1),
            MODELS_DIR / "random_forest_model.joblib",
        ),
        "SVM (RBF)": (
            Pipeline([("scaler", StandardScaler()), ("svc", SVC(kernel="rbf", C=10.0, gamma="scale", probability=True, random_state=RANDOM_SEED))]),
            MODELS_DIR / "svm_model.joblib",
        ),
        "KNN (k=5)": (
            Pipeline([("scaler", StandardScaler()), ("knn", KNeighborsClassifier(n_neighbors=5, weights="distance"))]),
            MODELS_DIR / "knn_model.joblib",
        ),
    }

    best_name = ""
    best_acc = -1.0
    best_preds = None

    print("\n--- MODEL EVALUATION ---")
    for name, (clf, model_path) in models.items():
        clf.fit(X_train, y_train)
        preds = clf.predict(X_test)
        joblib.dump(clf, model_path)

        acc = accuracy_score(y_test, preds)
        prec = precision_score(y_test, preds, average="macro", zero_division=0)
        rec = recall_score(y_test, preds, average="macro", zero_division=0)
        f1 = f1_score(y_test, preds, average="macro", zero_division=0)
        print(f"{name:15s} | Acc: {acc:.4f} | Prec: {prec:.4f} | Rec: {rec:.4f} | Macro-F1: {f1:.4f}")

        if acc > best_acc:
            best_acc = acc
            best_name = name
            best_preds = preds

    print(f"\nBest Model: {best_name} (Accuracy: {best_acc:.4f})")

    # Save classification report for best model
    report_dict = classification_report(y_test, best_preds, labels=classes, output_dict=True, zero_division=0)
    pd.DataFrame(report_dict).transpose().to_csv(EVAL_DIR / "classification_report.csv")

    # Save per-class accuracy
    cm = confusion_matrix(y_test, best_preds, labels=classes)
    per_class_rows = []
    for idx, cls in enumerate(classes):
        total = int(cm[idx].sum())
        correct = int(cm[idx, idx])
        acc_cls = round((correct / total) * 100, 2) if total else 0.0
        per_class_rows.append([cls, total, correct, acc_cls])

    with (EVAL_DIR / "per_class_accuracy.csv").open("w", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow(["class_name", "test_samples", "correct", "accuracy_pct"])
        writer.writerows(per_class_rows)

    plot_confusion_matrix(cm, classes, best_name, EVAL_DIR / "confusion_matrix.png")

    # Print top confused pairs
    confused_pairs: List[Tuple[int, str, str]] = []
    for i in range(len(classes)):
        for j in range(len(classes)):
            if i != j and cm[i, j] > 0:
                confused_pairs.append((int(cm[i, j]), classes[i], classes[j]))
    confused_pairs.sort(reverse=True)
    print("\nTop Confused Pairs (True -> Predicted):")
    for count, t_cls, p_cls in confused_pairs[:10]:
        print(f"  {t_cls} -> {p_cls}: {count}")


if __name__ == "__main__":
    main()
