# Mudra — Extended Machine-Learning Evaluation Report

*Read-only evaluation on the untouched 963-sample test set (`dataset/landmarks/testing_landmarks.csv`) using `models/svm_model.joblib` and `scripts/feature_engineering.py`. No model weights, datasets, or production files were modified.*

---

## 1. Extended Classification & Calibration Metrics (Directly Measured, `n = 963`)
| Metric | Value | Notes / Formula |
| --- | ---: | --- |
| **Overall Accuracy** | **91.07%** (`877 / 963`) | Preserved baseline |
| **Balanced Accuracy** | **90.63%** (`0.9063`) | Mean of per-class recalls across 30 classes |
| **Top-2 Accuracy** | **97.72%** (`0.9772`) | True class in top-2 calibrated probabilities |
| **Multiclass Log Loss** | **0.3746** | $-\frac{1}{N}\sum_i \log p_{i, y_i}$ |
| **Multiclass Brier Score** | **0.1484** | $\frac{1}{N}\sum_i \sum_k (p_{i,k} - y_{i,k})^2$ |
| **Expected Calibration Error (ECE)** | **0.1165** | 10 equal-width bins on `[0.0, 1.0]`: $\sum_{b=1}^{10} \frac{|B_b|}{N} |\text{acc}(B_b) - \text{conf}(B_b)|$ |

---

## 2. Calibration & Leakage Inspection
- **Method:** `SVC(kernel="rbf", C=10.0, gamma="scale", probability=True, random_state=42)` in `scripts/train_classifiers.py` fits internal 5-fold cross-validated Platt scaling strictly on `training_landmarks.csv` (`n = 2,184`).
- **Leakage Check:** Zero test-data leakage—`testing_landmarks.csv` was never used for fitting, calibration, or threshold selection.
- **Confidence Distribution (`docs/pre_launch_evaluation/confidence_distribution.png`):**
  - **Correct predictions (`n = 877`):** Mean top-1 probability = **`0.8225`**
  - **Incorrect predictions (`n = 86`):** Mean top-1 probability = **`0.5049`**

---

## 3. Normalised Confusion Matrix
Saved to `docs/pre_launch_evaluation/normalized_confusion_matrix.png` (`normalize='true'`, row-normalised recall per class).

---

## 4. Offline Inference Latency vs. Live Camera Latency
- **Directly Measured Offline Latency (averaged over 963 test samples on CPU):**
  - 87-D Feature Extraction: **`0.0423 ms`** / sample
  - SVM `predict_proba`: **`0.1489 ms`** / sample
  - **Total Feature + SVM Inference:** **`0.1913 ms`** / sample
- **Live Camera Recognition Latency (Unmeasured in this session):** Full end-to-end live latency includes browser `480×360` JPEG encoding, HTTP upload to FastAPI, OpenCV decode, MediaPipe Hand Landmarker inference, One Euro Filter, and 3-frame temporal confirmation (`CAPTURE_INTERVAL_MS = 220`, ~`0.66–0.88s` confirmation). Use `docs/pre_launch_evaluation/real_world_testing_template.csv` to record live timing.
