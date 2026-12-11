# Classification Error Investigation & Feature Recommendations

## 1. Observed Confusion Pairs (SVM RBF — 91.07% Static Test Accuracy)
From `docs/model_evaluation/model_comparison.md`:
- **`24-Bhramara` ↔ `12-Katakamukha_1` (10 + 3 errors):** Both involve thumb-to-index/middle contact with remaining fingers curled or extended. In 2D/3D MediaPipe projections, slight camera-angle shifts obscure which finger touches the thumb.
- **`2-Tripataka` → `1-Pataka` (6 errors):** Distinguished primarily by ring-finger flexion at the PIP/MCP joint. Mild bending in `Tripataka` can fall within `Pataka`'s variance.
- **`23-Chathura` → `26-Hamsapaksha` (5 errors):** Both feature extended/partially bent outer fingers with thumb placement differences near the palm.
- **`21-Kangula` → `28-Mukula` (5) & `27-Samdamsha` (5):** All three involve clustered/converging fingertips where self-occlusion reduces landmark separation.

## 2. Adequacy of Current 87 Features
The current 87-D vector (`60` normalized coords + `15` joint angles + `5` wrist-to-tip + `4` thumb-to-tip + `3` adjacent-tip distances) captures overall hand shape well, but lacks explicit **finger-to-palm-plane** and **pairwise fingertip-to-MCP** geometry.

## 3. Recommendations for Future Model-Improvement Experiment
*(Do not apply without separate validation)*
1. **Thumb-to-Palm-Center & Finger-to-Palm-Center Distances:** Helps separate `Kangula`, `Mukula`, and `Samdamsha`.
2. **Ring-Finger Flexion Ratio (Tip-to-MCP / Palm Scale):** Specifically targets `Pataka` vs `Tripataka`.
3. **Relative Finger-Pair Ratios (Index-Thumb vs Middle-Thumb):** Helps disambiguate `Bhramara` from `Katakamukha_1`.
4. **Cross-Validated Feature Ablation:** Evaluate each candidate feature group with 5-fold CV on `training_landmarks.csv` before updating `scripts/feature_engineering.py`.
