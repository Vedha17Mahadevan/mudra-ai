# Recognition Strategy Comparison

Evaluating three candidate approaches for **Mudra** (Bharatanatyam Asamyutha Hastas) on an **Intel Iris Xe** laptop with real-time webcam input.

| Criterion | A. Direct CNN (e.g., MobileNetV3) | B. MediaPipe Landmarks + Lightweight Classifier (SVM / MLP / RF) | C. Geometric Landmark Comparison (Angles & Distances) |
| --- | --- | --- | --- |
| **Advantages** | Learns raw pixel cues, including subtle wrist/palm shading when fingers occlude. | Background-invariant; invariant to skin tone, lighting, and camera distance once normalized; tiny model size (< 1 MB). | Zero training required; fully interpretable feedback ("curve your ring finger more"). |
| **Disadvantages** | High risk of overfitting to Kokul1984's uniform beige background; fails on cluttered webcam feeds without heavy augmentation. | Depends on MediaPipe detecting the hand; self-occluded mudras (`Mushti`, `Kapitta`, `Katakamukha`) may have noisy 2D landmarks. | Brittle for 30-class fine-grained distinctions (`Katakamukha_1/2/3`, `Pataka` vs `Arala`); hard to tune thresholds manually. |
| **Compute (Intel Iris Xe)** | Moderate (15–30 ms/frame with ONNX/WebGL); higher memory footprint. | Very low (~5–12 ms/frame for MediaPipe + <1 ms for SVM/MLP). | Very low (~5–12 ms/frame for MediaPipe + <1 ms math). |
| **Webcam Suitability** | Poor unless trained with synthetic background replacement. | **High** — landmarks naturally strip away background clutter. | Moderate — good for binary hints, weak for 30-way classification. |
| **Training Requirements** | GPU/CPU fine-tuning of CNN + background augmentation pipeline. | Fast CPU training (< 30 seconds) on extracted 21×3 landmark vectors. | None (rule-based), but high manual engineering effort. |
