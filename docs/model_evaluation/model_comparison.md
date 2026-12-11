# Model Comparison & Evaluation Report (Phase 4)

## 1. Dataset & Feature Setup
- **Training Samples:** 2,184 (from `dataset/landmarks/training_landmarks.csv`)
- **Testing Samples:** 963 (from `dataset/landmarks/testing_landmarks.csv`, strictly held out)
- **Classes:** 30 Bharatanatyam Asamyutha Hastas
- **Features (87-D):** 60 normalized 3D coordinates (`norm_x/y/z` for landmarks 1–20), 15 finger joint angles, 5 fingertip-to-wrist distances, 4 thumb-to-fingertip distances, and 3 adjacent fingertip distances (implemented in `scripts/feature_engineering.py`).
- **Random Seed:** `42`

## 2. Classifier Comparison (Testing Set)

| Model | Accuracy | Macro Precision | Macro Recall | Macro F1 | Saved Artifact |
| --- | ---: | ---: | ---: | ---: | --- |
| **SVM (RBF, C=10)** | **91.07%** | **0.9123** | **0.9057** | **0.9062** | `models/svm_model.joblib` |
| Random Forest (200 trees) | 89.93% | 0.8977 | 0.8923 | 0.8911 | `models/random_forest_model.joblib` |
| KNN (k=5, distance) | 85.67% | 0.8571 | 0.8499 | 0.8485 | `models/knn_model.joblib` |

## 3. Confusion Analysis (SVM RBF)
Top confused pairs on the static testing set:
- `24-Bhramara` ↔ `12-Katakamukha_1` (10 + 3 misclassifications): Both share a thumb-middle/index pinch with curled/extended outer fingers.
- `2-Tripataka` → `1-Pataka` (6): Slight ring-finger bend in `Tripataka` can resemble `Pataka` in 2D/3D landmark projection.
- `23-Chathura` → `26-Hamsapaksha` (5), `21-Kangula` → `28-Mukula` (5) / `27-Samdamsha` (5), `17-Padmakosha` → `27-Samdamsha` (5).

## 4. Recommendation for React Integration
**SVM (RBF)** is the best-performing lightweight classifier (**91.07%** static test accuracy) and is fast enough (< 1 ms inference per frame) for real-time webcam use on an Intel Iris Xe laptop. Note that static-image test accuracy does not guarantee identical live webcam accuracy; real-time smoothing (e.g., majority vote over 5–7 frames) and webcam validation should be added in the next phase.
