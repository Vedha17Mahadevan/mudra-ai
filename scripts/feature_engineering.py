"""
Reusable Feature Engineering Pipeline for Mudra Landmark Classification.

Computes scale- and translation-invariant geometric features from 21 normalized
3D hand landmarks (wrist-centered, palm-size normalized). Designed for reuse
in both offline training and real-time webcam inference.
"""

from __future__ import annotations

import math
from typing import List, Sequence, Tuple

import numpy as np

# 5 fingers: (base/wrist-adjacent, MCP, PIP, DIP/IP, TIP)
FINGER_CHAINS = [
    (0, 1, 2, 3, 4),     # Thumb
    (0, 5, 6, 7, 8),     # Index
    (0, 9, 10, 11, 12),  # Middle
    (0, 13, 14, 15, 16), # Ring
    (0, 17, 18, 19, 20), # Pinky
]

FINGERTIPS = (4, 8, 12, 16, 20)


def _dist(a: Sequence[float], b: Sequence[float]) -> float:
    return math.sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2)


def _angle(a: Sequence[float], b: Sequence[float], c: Sequence[float]) -> float:
    """Angle in radians at vertex b formed by segments b->a and b->c."""
    v1 = (a[0] - b[0], a[1] - b[1], a[2] - b[2])
    v2 = (c[0] - b[0], c[1] - b[1], c[2] - b[2])
    n1 = math.sqrt(v1[0] ** 2 + v1[1] ** 2 + v1[2] ** 2)
    n2 = math.sqrt(v2[0] ** 2 + v2[1] ** 2 + v2[2] ** 2)
    if n1 < 1e-6 or n2 < 1e-6:
        return 0.0
    cos_val = (v1[0] * v2[0] + v1[1] * v2[1] + v1[2] * v2[2]) / (n1 * n2)
    cos_val = max(-1.0, min(1.0, cos_val))
    return math.acos(cos_val)


def extract_features_from_normalized(norm_coords: Sequence[Tuple[float, float, float]]) -> np.ndarray:
    """
    Convert 21 normalized (x, y, z) landmarks into an 87-D feature vector:
      - 60 normalized coordinates (landmarks 1..20)
      - 15 finger joint angles (3 per finger)
      - 5 fingertip-to-wrist distances
      - 4 thumb-to-fingertip distances
      - 3 adjacent fingertip distances
    """
    features: List[float] = []

    # 1. Normalized coordinates (skip wrist 0 since it is always 0,0,0)
    for i in range(1, 21):
        features.extend(norm_coords[i])

    # 2. Finger joint angles
    for c0, c1, c2, c3, c4 in FINGER_CHAINS:
        features.append(_angle(norm_coords[c0], norm_coords[c1], norm_coords[c2]))
        features.append(_angle(norm_coords[c1], norm_coords[c2], norm_coords[c3]))
        features.append(_angle(norm_coords[c2], norm_coords[c3], norm_coords[c4]))

    # 3. Fingertip-to-wrist distances
    wrist = norm_coords[0]
    for tip in FINGERTIPS:
        features.append(_dist(wrist, norm_coords[tip]))

    # 4. Thumb-to-other-fingertips distances
    thumb_tip = norm_coords[4]
    for tip in (8, 12, 16, 20):
        features.append(_dist(thumb_tip, norm_coords[tip]))

    # 5. Adjacent fingertip distances
    for t1, t2 in ((8, 12), (12, 16), (16, 20)):
        features.append(_dist(norm_coords[t1], norm_coords[t2]))

    return np.asarray(features, dtype=np.float32)
