"""
Adaptive One Euro Filter for 21-landmark 3D hand tracking.

Smooths jitter at low speeds while preserving responsiveness during intentional
finger movements, before the 87-feature extraction pipeline.
"""

from __future__ import annotations

import math
import time
from typing import List, Optional, Tuple


class _LowPassFilter:
    def __init__(self, alpha: float) -> None:
        self._alpha = alpha
        self._y: Optional[float] = None

    def filter(self, value: float, alpha: float) -> float:
        self._alpha = alpha
        if self._y is None:
            self._y = value
        else:
            self._y = alpha * value + (1.0 - alpha) * self._y
        return self._y

    def reset(self) -> None:
        self._y = None


class _OneEuro1D:
    def __init__(self, min_cutoff: float = 1.0, beta: float = 0.05, d_cutoff: float = 1.0) -> None:
        self._min_cutoff = min_cutoff
        self._beta = beta
        self._d_cutoff = d_cutoff
        self._x_filter = _LowPassFilter(1.0)
        self._dx_filter = _LowPassFilter(1.0)
        self._last_time: Optional[float] = None
        self._last_x: Optional[float] = None

    @staticmethod
    def _alpha(cutoff: float, dt: float) -> float:
        tau = 1.0 / (2.0 * math.pi * cutoff)
        return 1.0 / (1.0 + tau / max(dt, 1e-4))

    def filter(self, x: float, t: float) -> float:
        if self._last_time is None or self._last_x is None:
            self._last_time = t
            self._last_x = x
            return self._x_filter.filter(x, 1.0)

        dt = max(t - self._last_time, 1e-4)
        dx = (x - self._last_x) / dt
        edx = self._dx_filter.filter(dx, self._alpha(self._d_cutoff, dt))
        cutoff = self._min_cutoff + self._beta * abs(edx)
        result = self._x_filter.filter(x, self._alpha(cutoff, dt))

        self._last_time = t
        self._last_x = result
        return result

    def reset(self) -> None:
        self._x_filter.reset()
        self._dx_filter.reset()
        self._last_time = None
        self._last_x = None


class LandmarkOneEuroFilter:
    """Applies independent One Euro Filters to all 21 (x, y, z) hand landmarks."""

    def __init__(self, min_cutoff: float = 1.2, beta: float = 0.08, d_cutoff: float = 1.0) -> None:
        self._filters = [
            (_OneEuro1D(min_cutoff, beta, d_cutoff), _OneEuro1D(min_cutoff, beta, d_cutoff), _OneEuro1D(min_cutoff, beta, d_cutoff))
            for _ in range(21)
        ]

    def filter_landmarks(self, landmarks) -> List[Tuple[float, float, float]]:
        t = time.monotonic()
        smoothed: List[Tuple[float, float, float]] = []
        for idx, lm in enumerate(landmarks):
            fx, fy, fz = self._filters[idx]
            smoothed.append((fx.filter(lm.x, t), fy.filter(lm.y, t), fz.filter(lm.z, t)))
        return smoothed

    def reset(self) -> None:
        for fx, fy, fz in self._filters:
            fx.reset()
            fy.reset()
            fz.reset()
