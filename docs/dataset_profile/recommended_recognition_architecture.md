# Recommended Recognition Architecture (MVP)

## Recommendation: **Approach B — MediaPipe Hand Landmarks + Lightweight Classifier (with Geometric Feedback)**

### Why Approach B Fits Best
1. **Solves the Kokul1984 Domain Gap:** Because Kokul1984 has a uniform beige studio background, a direct CNN (Approach A) will struggle on real-world webcams. Extracting 21 3D hand landmarks via MediaPipe immediately removes background, lighting, and skin-tone variance.
2. **Real-Time on Intel Iris Xe:** MediaPipe Hand Landmarker runs smoothly in-browser (`@mediapipe/tasks-vision` WebAssembly/WebGL) or in Python, and a small MLP or RBF-SVM on normalized 63-D landmark vectors adds < 1 ms of latency.
3. **Educational Feedback:** Combining Approach B's classification with Approach C's finger-angle heuristics lets **Mudra** tell learners *why* a gesture is off (e.g., thumb position in `Arala` vs `Pataka`).

### Preprocessing & Normalization Needed
- **Do not** resize or alter raw images in `dataset/raw/kokul1984/`.
- During landmark extraction (into `dataset/landmarks/`):
  - Translate landmarks so the wrist (landmark `0`) is at `(0, 0, 0)`.
  - Scale-normalize by the palm size (distance from wrist `0` to middle-finger MCP `9`).
  - Mirror-augment (flip X) so both left and right hands are supported.

### Next Implementation Milestone
1. Install Python dependencies (`pillow`, `imagehash`, `mediapipe`, `opencv-python`, `matplotlib`) and download `models/hand_landmarker.task`.
2. Run `scripts/audit_dataset_quality.py` and `scripts/assess_mediapipe.py` to verify actual MediaPipe detection rates on all 30 classes (especially `Mushti`, `Kapitta`, and `Katakamukha_1/2/3`).
3. Review the flagged class labels (`Katakamukha_1/2/3` and transliterations) with a Bharatanatyam practitioner.
