# Kokul1984 Dataset Quality Audit

## Executive Summary
- **Is the dataset suitable for MVP?** **Yes, with domain-adaptation caveats.** The dataset is cleanly balanced (30 classes, 80 Training + 35 Testing per class, 3,450 total JPEGs at 900×900 px, 0 corrupted files, 0 exact MD5 duplicates). However, its uniform studio background and single-subject framing mean a raw image classifier will overfit to the beige studio backdrop unless we use hand-landmark extraction or aggressive background/lighting augmentation.

## 1. Visual Quality, Background & Lighting Consistency
Based on direct inspection of `docs/dataset_profile/sample_grid.png`:
- **Background:** Uniform, uncluttered beige/cream studio backdrop across all 30 classes.
- **Lighting:** Even, diffused studio lighting with minimal harsh shadows.
- **Subject & Framing:** Single right hand entering from the right edge of the frame, wearing a gold bangle on the wrist.
- **Real-World Webcam Gap:** Real-world webcam users will have varied backgrounds, skin tones, lighting conditions, left/right hands, and camera distances. The dataset alone lacks this environmental diversity.

## 2. Hand Visibility & Finger Occlusion
- **Clear / Unoccluded Gestures:** `1-Pataka`, `6-Ardhachandra`, `7-Arala`, `22-Alapadma`, `27-Samdamsha`, `15-Suchi`, `16-Chandrakala` show well-separated fingers.
- **Self-Occluded / Curled Gestures:** `9-Mushti`, `10-Shikara`, `11-Kapitta`, `28-Mukula`, `29-Tamrachuda`, `12-Katakamukha_1`, `13-Katakamukha_2`, `14-Katakamukha_3`, and `24-Bhramara` involve curled fingers or overlapping fingertips, which can challenge 2D landmarking.

## 3. Near-Duplicate & Cross-Split Leakage Check
- **Status:** Automated pHash script created at `scripts/audit_dataset_quality.py` (outputs to `docs/dataset_profile/near_duplicate_report.csv`).
- **Environment Note:** Python (`imagehash`, `Pillow`) is not installed in the current environment, so pHash execution is pending. Run `python scripts/audit_dataset_quality.py` locally to populate `near_duplicate_report.csv`.

## 4. MediaPipe Compatibility Assessment
- **Status:** Assessment script created at `scripts/assess_mediapipe.py` (outputs to `docs/dataset_profile/mediapipe_detection_report.csv` and `docs/dataset_profile/mediapipe_sample_preview.png`).
- **Requirements:** `pip install mediapipe opencv-python matplotlib` and `models/hand_landmarker.task`.

## 5. Class Labels Requiring Domain-Expert Verification
All 30 original class names are preserved. The following require Bharatanatyam practitioner review:
- **Katakamukha variants:** `12-Katakamukha_1`, `13-Katakamukha_2`, `14-Katakamukha_3` (confirm whether these represent distinct regional/sampradaya variations or wrist/finger-touch sub-variants, and whether they should remain separate in the MVP UI).
- **Spelling / Transliteration:** `10-Shikara` (*Shikhara*), `11-Kapitta` (*Kapittha*), `18-Sarpashirasha` (*Sarpashirsha*), `25-Hamsassya` (*Hamsasya*), `4-Kartharimukha` (*Kartarimukha*).
