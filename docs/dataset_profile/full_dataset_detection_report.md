# Full Dataset MediaPipe Detection Report

## Summary
- **Model:** `models/hand_landmarker.task` (`num_hands=1`, `min_hand_detection_confidence=0.5`)
- **Total Images Processed:** 3,450 (2,400 Training + 1,050 Testing)
- **Training Detected:** **2,184 / 2,400** (**91.0%**)
- **Testing Detected:** **963 / 1,050** (**91.71%**)
- **Overall Detected:** **3,147 / 3,450** (**91.22%**)
- **Failed Detections Recorded:** 303 images (216 Training, 87 Testing) — logged with `status=no_hand_detected` in `dataset/landmarks/detection_summary.csv`.

## Output Artifacts
- `dataset/landmarks/training_landmarks.csv` (2,184 rows, 21 raw + 21 normalized 3D landmarks)
- `dataset/landmarks/testing_landmarks.csv` (963 rows, 21 raw + 21 normalized 3D landmarks)
- `dataset/landmarks/detection_summary.csv` (all 3,450 image records)
- `docs/dataset_profile/landmark_sample_preview.png`

## Conclusion
With **91.22%** overall detection across all 3,450 images and clean split preservation, the Kokul1984 dataset **can reliably support a MediaPipe landmark-based mudra recognition system** for the MVP.
