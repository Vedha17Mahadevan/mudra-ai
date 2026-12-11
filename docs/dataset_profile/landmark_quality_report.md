# Landmark Quality & Normalization Report

## 1. Visual Quality on Challenging Classes
Based on `docs/dataset_profile/landmark_sample_preview.png`:
- **Wrist & Palm Landmarks:** Consistently anchored across all 6 focus classes (`12-Katakamukha_1`, `13-Katakamukha_2`, `14-Katakamukha_3`, `23-Chathura`, `24-Bhramara`, `28-Mukula`).
- **Fingertip & Joint Alignment:** Even in tight, self-occluded postures like `28-Mukula` (all fingertips touching) and `24-Bhramara` (thumb-middle pinch with curled index), MediaPipe places all 21 landmarks plausibly along the phalanges when the hand is detected.
- **Limitations:** 8.78% of images (303/3,450) failed initial detection at `min_hand_detection_confidence=0.5`, primarily in heavily curled or side-profile poses. No landmarks were fabricated for failed detections.

## 2. Normalization Strategy Evaluated
Both raw (`raw_x_i`, `raw_y_i`, `raw_z_i`) and normalized (`norm_x_i`, `norm_y_i`, `norm_z_i`) coordinates are preserved in `training_landmarks.csv` and `testing_landmarks.csv`:
- **Wrist-Centered Coordinates:** Subtracting landmark `0` (wrist) removes translation/position bias in the camera frame.
- **Palm-Size Normalization:** Dividing by the Euclidean distance between landmark `0` (wrist) and landmark `9` (middle-finger MCP) makes features scale-invariant to camera distance.
- **Recommended Classifier Features:**
  1. `norm_x_1..20`, `norm_y_1..20`, `norm_z_1..20` (60-D scale/translation-invariant coordinates).
  2. **Relative fingertip-to-wrist & fingertip-to-thumb distances** (helps separate `Katakamukha_1/2/3`, `Bhramara`, and `Mukula`).
  3. **Finger joint flexion angles** (PIP/DIP angles to distinguish `Pataka` vs `Arala` vs `Tripataka`).
