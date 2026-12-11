# Mudra — Systematic Pre-Launch Evaluation Report

*Read-only evaluation conducted prior to first public release. No source code, model weights, or datasets were modified.*

---

## 1. Existing Baseline (Verified from Code & Artifacts)
- **Classes:** 30 Bharatanatyam Asamyutha Hasta classes (`1-Pataka` through `30-Trishula`).
- **Dataset (`dataset/raw/kokul1984/`):** 3,450 JPEGs (`900 × 900` px), 80 Training + 35 Testing per class (2,400 Training / 1,050 Testing), 0 corrupted files, 0 exact MD5 duplicates.
- **Split Methodology:** Image-based `Training/` and `Testing/` split from the Kokul1984 studio dataset (single-subject, uniform beige backdrop). Near-duplicate pHash leakage across splits has not yet been executed (`scripts/audit_dataset_quality.py` is ready to run).
- **Landmark Extraction (`dataset/landmarks/`):** MediaPipe Hand Landmarker detected **2,184 / 2,400 (91.0%)** Training and **963 / 1,050 (91.71%)** Testing hands (**91.22%** overall).
- **Model & Calibration (`models/svm_model.joblib`):** `Pipeline([StandardScaler(), SVC(kernel="rbf", C=10.0, gamma="scale", probability=True, random_state=42)])` trained strictly on `training_landmarks.csv` (no test-data leakage). `probability=True` uses scikit-learn's internal 5-fold cross-validated Platt scaling.

---

## 2. Classification Metrics (Directly Measured on 963 Untouched Test Samples)
- **Overall Accuracy:** **91.07%** (`877 / 963`)
- **Macro Average:** Precision `0.9123` | Recall `0.9057` | F1-Score `0.9062`
- **Weighted Average:** Precision `0.9169` | Recall `0.9107` | F1-Score `0.9110`

---

## 3. Confusion Matrix
Saved to `docs/pre_launch_evaluation/confusion_matrix.png`.

Top confused pairs observed on the static test set:
- `24-Bhramara` → `12-Katakamukha_1` (`10`) and `12-Katakamukha_1` → `24-Bhramara` (`3`)
- `2-Tripataka` → `1-Pataka` (`6`)
- `23-Chathura` → `26-Hamsapaksha` (`5`)
- `21-Kangula` → `28-Mukula` (`5`) and `21-Kangula` → `27-Samdamsha` (`5`)
- `17-Padmakosha` → `27-Samdamsha` (`5`)

---

## 4. Class-Wise Strengths & Weaknesses (Focus Classes)
- **Easiest (`100%` static test accuracy):** `15-Suchi` (`32/32`).
- **Strong (`90.6%`):** `30-Trishula` (`29/32`; confused with `25-Hamsassya` [2], `4-Kartharimukha` [1]).
- **Moderate / Challenging:**
  - `23-Chathura` (`21/32`, `65.6%`; confused with `26-Hamsapaksha` [5], `24-Bhramara` [2], `21-Kangula` [2]).
  - `21-Kangula` (`15/25`, `60.0%`; confused with `27-Samdamsha` [5], `28-Mukula` [5]).
  - `24-Bhramara` and `28-Mukula`: suffer from both lower MediaPipe detection (`40%` in initial 5-sample Training check) and fingertip-convergence overlap.

---

## 5. Recognition Reliability Findings (Code Inspection)
- **One Euro Filter (`backend/services/one_euro_filter.py`):** Smooths 21 `(x, y, z)` landmarks before normalization and resets when no hand is detected.
- **Temporal Stabilization (`frontend/src/components/CompactCameraPanel.jsx`):**
  - `CALIBRATION_FRAMES = 1`, `CAPTURE_INTERVAL_MS = 220`, `SMOOTHING_WINDOW = 8`, `MIN_FRAMES_TO_CONFIRM = 3` (~`0.66–0.88s` confirmation time).
  - Weighted temporal voting (`(idx + 1) * confidence`) with `CONFIDENCE_THRESHOLD = 0.30` and `AMBIGUITY_MARGIN = 0.04`.
  - Retains confirmed mudra until another candidate wins or the hand disappears.
- **Concurrency & Cleanup:** `inFlightRef.current` prevents overlapping `/predict` calls; `stopCameraRef` ensures `MediaStream` tracks are stopped on unmount.

---

## 6. Dataset & Evaluation Limitations
- **Single-Subject Studio Bias:** Kokul1984 has uniform beige backgrounds and a single right hand; live webcam accuracy on diverse users/backgrounds is **not** guaranteed by the 91.07% static test score.
- **30 Classes vs. 28 Traditional Hastas:** `12-Katakamukha_1/2/3` represent 3 model classes mapped to `katakamukha` in `frontend/src/utils/hastaData.js`.

---

## 7. Real-World Evaluation Protocol (Unperformed — Ready for Execution)
- **Participants:** 3–5 Bharatanatyam dancers not in Kokul1984.
- **Scope:** All 30 mudras, multiple attempts per mudra across varied lighting, backgrounds, camera distances, and left/right hand orientations.
- **Recording Template:** `docs/pre_launch_evaluation/real_world_testing_template.csv`.

---

## 8. Educational Content Review (Code Inspection)
- **Verified Source:** `frontend/src/data/asamyuta_hastas_bharatanatyam.json` (28 Abhinayadarpana entries).
- **Pending Teacher Review:** `pronunciation` is `null` (displays `"Content coming soon"`), and `12-Katakamukha_1/2/3` visual distinctions require practitioner verification.

---

## 9. Priority Improvements (Post-Preview)
1. Execute `real_world_testing_template.csv` with 3–5 external dancers.
2. Run `scripts/audit_dataset_quality.py` to quantify pHash near-duplicates.
3. Have a Bharatanatyam teacher review `pronunciation` and `Katakamukha_1/2/3`.

---

## 10. Overall Public-Preview Readiness Assessment
**Ready for Public Preview** (with documented static-test accuracy of **91.07%**, environment-based `VITE_API_URL` / `ALLOWED_ORIGINS` configuration, and live-webcam privacy notice).
