import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Camera, CameraOff, RotateCcw, AlertCircle, Hand } from 'lucide-react';

const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:8000').replace(/\/$/, '');
const API_URL = `${API_BASE}/predict`;
const CAPTURE_INTERVAL_MS = 220;
const CALIBRATION_FRAMES = 1;
const SMOOTHING_WINDOW = 8;
const MIN_FRAMES_TO_CONFIRM = 3;
const MIN_STABILITY_WEIGHT_RATIO = 0.52;
const CONFIDENCE_THRESHOLD = 0.3;
const AMBIGUITY_MARGIN = 0.04;
const UNCERTAIN_FRAME_LIMIT = 20;

const HAND_CONNECTIONS = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [17, 18], [18, 19], [19, 20],
  [0, 17],
];

function getCameraErrorMessage(err) {
  if (!err) return 'Unable to access camera.';
  if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
    return 'Camera permission denied. Please allow camera access in your browser and Windows privacy settings.';
  }
  if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
    return 'No camera detected. Please connect a webcam and try again.';
  }
  if (err.name === 'NotReadableError' || err.name === 'TrackStartError') {
    return 'Camera is already in use by another application. Close other apps using the camera and retry.';
  }
  if (err.name === 'OverconstrainedError') {
    return 'Camera does not support the requested resolution.';
  }
  return err.message || 'Failed to start camera.';
}

export default function CompactCameraPanel({
  onStateChange,
  promptText = 'Click Start Camera to begin.',
  frameClassName = '',
  overlaySlot = null,
}) {
  const videoRef = useRef(null);
  const overlayRef = useRef(null);
  const captureCanvasRef = useRef(null);
  const streamRef = useRef(null);
  const timerRef = useRef(null);
  const inFlightRef = useRef(false);
  const historyRef = useRef([]);
  const calibrationCountRef = useRef(0);
  const confirmedMudraRef = useRef(null);
  const noisyCountRef = useRef(0);
  const uncertainCountRef = useRef(0);

  const [isStreaming, setIsStreaming] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [handDetected, setHandDetected] = useState(false);

  const emitState = useCallback(
    (streaming, detected, mudra, message, allPredictions = []) => {
      if (onStateChange) {
        onStateChange({
          isStreaming: streaming,
          handDetected: detected,
          recognisedMudra: mudra,
          statusMessage: message,
          allPredictions,
        });
      }
    },
    [onStateChange]
  );

  const drawLandmarks = useCallback((landmarks) => {
    const canvas = overlayRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;

    const width = video.videoWidth || 640;
    const height = video.videoHeight || 480;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, width, height);
    if (!landmarks || landmarks.length === 0) return;

    ctx.strokeStyle = 'rgba(197, 161, 90, 0.85)';
    ctx.lineWidth = 2;
    for (const [s, e] of HAND_CONNECTIONS) {
      const a = landmarks[s];
      const b = landmarks[e];
      if (!a || !b) continue;
      ctx.beginPath();
      ctx.moveTo(a.x * width, a.y * height);
      ctx.lineTo(b.x * width, b.y * height);
      ctx.stroke();
    }

    ctx.fillStyle = '#D9AE54';
    for (const pt of landmarks) {
      ctx.beginPath();
      ctx.arc(pt.x * width, pt.y * height, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }, []);

  const resetRecognition = useCallback(
    (streaming = isStreaming) => {
      historyRef.current = [];
      calibrationCountRef.current = 0;
      confirmedMudraRef.current = null;
      noisyCountRef.current = 0;
      uncertainCountRef.current = 0;
      emitState(
        streaming,
        false,
        null,
        streaming ? 'Hand not detected. Position your hand inside the frame.' : 'Waiting for camera. Click Start Camera to begin.'
      );
    },
    [emitState, isStreaming]
  );

  const processPrediction = useCallback(
    (predictedClass, confidence, allPredictions = [], landmarks = []) => {
      // Stage 1: Hand calibration (verify all 21 landmarks consistently)
      if (landmarks.length < 21) {
        calibrationCountRef.current = 0;
        emitState(true, true, confirmedMudraRef.current, 'Hand detected – calibrating...', allPredictions);
        return;
      }

      if (calibrationCountRef.current < CALIBRATION_FRAMES) {
        calibrationCountRef.current += 1;
        emitState(true, true, null, 'Hand detected – analysing...', allPredictions);
        return;
      }

      // Stage 2: Confidence & ambiguity check (top-1 vs top-2 margin)
      const top2Confidence = allPredictions[1]?.confidence || 0;
      const isAmbiguous = confidence - top2Confidence < AMBIGUITY_MARGIN;

      if (!predictedClass || confidence < CONFIDENCE_THRESHOLD || isAmbiguous) {
        uncertainCountRef.current += 1;
        // Retain confirmed mudra until another candidate is consistently recognised or hand disappears
        if (confirmedMudraRef.current) {
          emitState(true, true, confirmedMudraRef.current, `Mudra recognised: ${confirmedMudraRef.current}`, allPredictions);
          return;
        }
        const msg =
          uncertainCountRef.current >= UNCERTAIN_FRAME_LIMIT
            ? 'Adjust your hand position and try again.'
            : 'Stabilising gesture...';
        emitState(true, true, null, msg, allPredictions);
        return;
      }

      // Stage 3: Weighted temporal voting
      const next = [...historyRef.current, { label: predictedClass, confidence }].slice(-SMOOTHING_WINDOW);
      historyRef.current = next;

      const weights = {};
      let totalWeight = 0;
      let bestLabel = predictedClass;
      let bestWeight = 0;

      next.forEach((entry, idx) => {
        const w = (idx + 1) * entry.confidence;
        weights[entry.label] = (weights[entry.label] || 0) + w;
        totalWeight += w;
        if (weights[entry.label] > bestWeight) {
          bestWeight = weights[entry.label];
          bestLabel = entry.label;
        }
      });

      const weightRatio = totalWeight > 0 ? bestWeight / totalWeight : 0;
      if (next.length >= MIN_FRAMES_TO_CONFIRM && weightRatio >= MIN_STABILITY_WEIGHT_RATIO) {
        noisyCountRef.current = 0;
        uncertainCountRef.current = 0;
        confirmedMudraRef.current = bestLabel;
        emitState(true, true, bestLabel, `Mudra recognised: ${bestLabel}`, allPredictions);
      } else {
        uncertainCountRef.current += 1;
        emitState(
          true,
          true,
          confirmedMudraRef.current,
          confirmedMudraRef.current ? `Mudra recognised: ${confirmedMudraRef.current}` : 'Stabilising gesture...',
          allPredictions
        );
      }
    },
    [emitState]
  );

  const captureAndPredict = useCallback(async () => {
    if (inFlightRef.current || !videoRef.current || !captureCanvasRef.current) return;
    const video = videoRef.current;
    if (video.readyState < 2 || video.videoWidth === 0) return;

    inFlightRef.current = true;
    try {
      const canvas = captureCanvasRef.current;
      canvas.width = 480;
      canvas.height = 360;
      canvas.getContext('2d').drawImage(video, 0, 0, 480, 360);

      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.8));
      if (!blob) return;

      const formData = new FormData();
      formData.append('file', blob, 'frame.jpg');

      const res = await fetch(API_URL, { method: 'POST', body: formData });
      if (!res.ok) throw new Error(`Backend error (${res.status})`);
      const data = await res.json();

      setError(null);
      const detected = Boolean(data.hand_detected);
      setHandDetected(detected);

      if (detected) {
        drawLandmarks(data.landmarks);
        processPrediction(data.predicted_class, data.confidence || 0, data.all_predictions || [], data.landmarks || []);
      } else {
        drawLandmarks([]);
        historyRef.current = [];
        calibrationCountRef.current = 0;
        confirmedMudraRef.current = null;
        noisyCountRef.current = 0;
        uncertainCountRef.current = 0;
        emitState(true, false, null, 'Hand not detected. Position your hand clearly in the frame.');
      }
    } catch {
      setError('Cannot reach recognition backend at localhost:8000. Ensure FastAPI is running.');
    } finally {
      inFlightRef.current = false;
    }
  }, [drawLandmarks, emitState, processPrediction]);

  const stopCamera = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.srcObject = null;
    }
    drawLandmarks([]);
    setIsStreaming(false);
    setHandDetected(false);
    resetRecognition(false);
  }, [drawLandmarks, resetRecognition]);

  const startCamera = useCallback(async () => {
    if (import.meta.env.DEV) console.log('[Mudra Camera] Camera button clicked');
    if (streamRef.current || isLoading) return;
    setError(null);
    if (!window.isSecureContext) {
      setError(
        `Camera access requires a secure context (HTTPS or http://localhost:5173). Current origin "${window.location.origin}" is not secure.`
      );
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setError('Your browser does not support webcam access (navigator.mediaDevices.getUserMedia).');
      return;
    }

    setIsLoading(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: 'user' },
        audio: false,
      });
      if (import.meta.env.DEV) {
        console.log('[Mudra Camera] getUserMedia success', stream.getVideoTracks()[0]?.label);
      }
      streamRef.current = stream;

      const video = videoRef.current;
      if (!video) {
        throw new Error('Video element is not mounted.');
      }
      if (import.meta.env.DEV) console.log('[Mudra Camera] Video element found');
      video.srcObject = stream;
      if (import.meta.env.DEV) console.log('[Mudra Camera] Stream attached');
      await video.play();
      if (import.meta.env.DEV) {
        console.log('[Mudra Camera] Video playback started');
        console.log('[Mudra Camera] Video dimensions:', video.videoWidth, 'x', video.videoHeight);
      }

      setIsStreaming(true);
      resetRecognition(true);
      timerRef.current = setInterval(captureAndPredict, CAPTURE_INTERVAL_MS);
    } catch (err) {
      setError(getCameraErrorMessage(err));
      stopCamera();
    } finally {
      setIsLoading(false);
    }
  }, [captureAndPredict, isLoading, resetRecognition, stopCamera]);

  const stopCameraRef = useRef(stopCamera);
  stopCameraRef.current = stopCamera;
  useEffect(() => () => stopCameraRef.current(), []);

  return (
    <div className="space-y-3">
      <div className={`heritage-frame overflow-hidden rounded-2xl bg-[#1A2920] shadow-[var(--shadow-soft)] transition-all duration-300 ${frameClassName}`}>
        <div className="relative h-[260px] sm:h-[300px] w-full bg-[#131F18]">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="relative z-10 h-full w-full object-cover"
          />
          <canvas
            ref={overlayRef}
            className="pointer-events-none absolute inset-0 z-20 h-full w-full object-cover"
          />
          {overlaySlot}
          <canvas ref={captureCanvasRef} className="hidden" />

          {!isStreaming && (
            <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#1A2920]/90 p-5 text-center">
              <Hand className="h-9 w-9 text-[#D9AE54] stroke-[1.25]" />
              <p className="mt-2.5 text-xs sm:text-sm text-[#FFF5E4]/85">{promptText}</p>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#C5A15A]/40 bg-[#263D30] px-4 py-3 text-[#FFF5E4]">
          <div className="flex items-center gap-2 text-xs font-medium">
            <span
              className={`h-2 w-2 rounded-full ${
                !isStreaming
                  ? 'bg-[#FFF5E4]/40'
                  : handDetected
                  ? 'bg-[#6EE7B7]'
                  : 'bg-[#D9AE54]'
              }`}
            />
            {!isStreaming ? 'Camera idle' : handDetected ? 'Hand Detected' : 'No hand detected'}
          </div>

          <div className="flex items-center gap-2.5">
            {isStreaming && (
              <button
                type="button"
                onClick={() => resetRecognition(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C5A15A] px-3.5 py-1.5 text-xs font-medium text-[#FFF5E4] hover:bg-[#C5A15A]/20"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Retry
              </button>
            )}

            {!isStreaming ? (
              <button
                type="button"
                onClick={startCamera}
                disabled={isLoading}
                className="inline-flex items-center gap-2 rounded-full bg-[#D9AE54] px-4 py-1.5 text-xs font-semibold text-[#39241B] hover:opacity-90 disabled:opacity-50"
              >
                <Camera className="h-3.5 w-3.5" />
                {isLoading ? 'Starting...' : 'Start Camera'}
              </button>
            ) : (
              <button
                type="button"
                onClick={stopCamera}
                className="inline-flex items-center gap-2 rounded-full bg-[#481522] border border-[#C5A15A]/70 px-4 py-1.5 text-xs font-medium text-[#FFF5E4] hover:bg-[#5B1728]"
              >
                <CameraOff className="h-3.5 w-3.5" />
                Stop Camera
              </button>
            )}
          </div>
        </div>
      </div>

      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-[#8B2635]/40 bg-[#481522] px-4 py-2.5 text-xs text-[#FFF5E4]">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D9AE54]" />
          <span>{error}</span>
        </div>
      )}

      <p className="text-center text-[11px] text-[#FFF5E4]/65">
        Camera frames are processed in real time and are not stored.
      </p>
    </div>
  );
}
