import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Camera, CameraOff, Hand, AlertCircle, Activity } from 'lucide-react';
import { KolamDivider } from './Motifs';

const API_BASE = (import.meta.env.VITE_API_URL || 'https://mudra-ai-pd3h.onrender.com').replace(/\/$/, '');
const API_URL = `${API_BASE}/predict`;
const CAPTURE_INTERVAL_MS = 350;
const CONFIDENCE_THRESHOLD = 0.45;
const SMOOTHING_WINDOW = 5;

const HAND_CONNECTIONS = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [17, 18], [18, 19], [19, 20],
  [0, 17],
];

export default function RecognitionPlayground() {
  const videoRef = useRef(null);
  const overlayRef = useRef(null);
  const captureCanvasRef = useRef(null);
  const streamRef = useRef(null);
  const timerRef = useRef(null);
  const inFlightRef = useRef(false);
  const historyRef = useRef([]);

  const [isStreaming, setIsStreaming] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [handDetected, setHandDetected] = useState(false);
  const [handedness, setHandedness] = useState(null);
  const [stableMudra, setStableMudra] = useState(null);
  const [confidence, setConfidence] = useState(0);
  const [top3, setTop3] = useState([]);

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

    ctx.strokeStyle = 'rgba(228, 169, 60, 0.75)';
    ctx.lineWidth = 2;
    for (const [startIdx, endIdx] of HAND_CONNECTIONS) {
      const a = landmarks[startIdx];
      const b = landmarks[endIdx];
      if (!a || !b) continue;
      ctx.beginPath();
      ctx.moveTo(a.x * width, a.y * height);
      ctx.lineTo(b.x * width, b.y * height);
      ctx.stroke();
    }

    ctx.fillStyle = '#DB8084';
    for (const pt of landmarks) {
      ctx.beginPath();
      ctx.arc(pt.x * width, pt.y * height, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }, []);

  const updateSmoothedPrediction = useCallback((predictedClass, rawConfidence) => {
    if (!predictedClass || rawConfidence < CONFIDENCE_THRESHOLD) {
      historyRef.current = [];
      setStableMudra(null);
      setConfidence(rawConfidence || 0);
      return;
    }

    const next = [...historyRef.current, predictedClass].slice(-SMOOTHING_WINDOW);
    historyRef.current = next;

    const counts = {};
    let bestLabel = predictedClass;
    let bestCount = 0;
    for (const label of next) {
      counts[label] = (counts[label] || 0) + 1;
      if (counts[label] > bestCount) {
        bestCount = counts[label];
        bestLabel = label;
      }
    }

    setStableMudra(bestLabel);
    setConfidence(rawConfidence);
  }, []);

  const captureAndPredict = useCallback(async () => {
    if (inFlightRef.current || !videoRef.current || !captureCanvasRef.current) return;
    const video = videoRef.current;
    if (video.readyState < 2) return;

    inFlightRef.current = true;
    try {
      const canvas = captureCanvasRef.current;
      canvas.width = 480;
      canvas.height = 360;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.8));
      if (!blob) return;

      const formData = new FormData();
      formData.append('file', blob, 'frame.jpg');

      const response = await fetch(API_URL, { method: 'POST', body: formData });
      if (!response.ok) {
        throw new Error(`Backend error (${response.status})`);
      }

      const data = await response.json();
      setError(null);
      setHandDetected(Boolean(data.hand_detected));
      setHandedness(data.handedness || null);

      if (data.hand_detected) {
        drawLandmarks(data.landmarks);
        setTop3(data.top_3 || []);
        updateSmoothedPrediction(data.predicted_class, data.confidence || 0);
      } else {
        drawLandmarks([]);
        setTop3([]);
        updateSmoothedPrediction(null, 0);
      }
    } catch (err) {
      setError(`Cannot reach recognition backend at ${API_BASE}. Check the backend connection.`);
    } finally {
      inFlightRef.current = false;
    }
  }, [drawLandmarks, updateSmoothedPrediction]);

  const stopWebcam = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    drawLandmarks([]);
    historyRef.current = [];
    setIsStreaming(false);
    setHandDetected(false);
    setHandedness(null);
    setStableMudra(null);
    setConfidence(0);
    setTop3([]);
  }, [drawLandmarks]);

  const startWebcam = useCallback(async () => {
    setError(null);
    setIsLoading(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: 'user' },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setIsStreaming(true);
      timerRef.current = setInterval(captureAndPredict, CAPTURE_INTERVAL_MS);
    } catch (err) {
      setError('Camera access denied or unavailable. Please allow webcam permissions.');
      stopWebcam();
    } finally {
      setIsLoading(false);
    }
  }, [captureAndPredict, stopWebcam]);

  useEffect(() => {
    return () => stopWebcam();
  }, [stopWebcam]);

  return (
    <section className="mx-auto max-w-6xl px-6 py-12 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--accent-terracotta)]">
          Experimental · Live Vision
        </p>
        <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Recognition Playground
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          Test the trained Asamyutha Hasta SVM classifier with live webcam input.
          Predictions are smoothed over {SMOOTHING_WINDOW} frames.
        </p>
        <KolamDivider className="mt-4" />
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Left: Webcam & Landmark Overlay */}
        <div className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-[var(--shadow-soft)]">
            <div className="relative aspect-[4/3] w-full bg-[#172030]/10">
              <video
                ref={videoRef}
                playsInline
                muted
                className="h-full w-full object-cover"
              />
              <canvas
                ref={overlayRef}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />
              <canvas ref={captureCanvasRef} className="hidden" />

              {!isStreaming && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  <Hand className="h-10 w-10 text-[var(--text-muted)] stroke-[1.25]" />
                  <p className="mt-3 text-sm text-[var(--text-secondary)]">
                    Click <strong>Start Webcam</strong> to begin live mudra recognition.
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] px-5 py-4">
              <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
                <span
                  className={`h-2 w-2 rounded-full ${!isStreaming
                    ? 'bg-[var(--text-muted)]'
                    : handDetected
                      ? 'bg-[var(--color-success)]'
                      : 'bg-[var(--accent-terracotta)]'
                    }`}
                />
                {!isStreaming
                  ? 'Camera idle'
                  : handDetected
                    ? `Hand detected (${handedness || 'Unknown'})`
                    : 'No hand detected'}
              </div>

              <div className="flex items-center gap-3">
                {!isStreaming ? (
                  <button
                    type="button"
                    onClick={startWebcam}
                    disabled={isLoading}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-5 py-2.5 text-xs font-medium tracking-wide text-[var(--btn-primary-text)] transition-opacity hover:opacity-90 disabled:opacity-50"
                  >
                    <Camera className="h-4 w-4" />
                    {isLoading ? 'Starting...' : 'Start Webcam'}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={stopWebcam}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] px-5 py-2.5 text-xs font-medium tracking-wide text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-card)]"
                  >
                    <CameraOff className="h-4 w-4" />
                    Stop Webcam
                  </button>
                )}
              </div>
            </div>
          </div>

          {error && (
            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[var(--color-error)]/30 bg-[var(--color-error)]/10 px-4 py-3 text-xs text-[var(--text-primary)]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-error)]" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Right: Prediction Readout */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          <div className="rounded-2xl bg-[var(--bg-card)] p-7 shadow-[var(--shadow-soft)]">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium tracking-widest uppercase text-[var(--text-muted)]">
                Predicted Mudra
              </span>
              <Activity className="h-4 w-4 text-[var(--accent-terracotta)]" />
            </div>

            <div className="mt-4">
              <p className="font-serif text-3xl font-medium text-[var(--text-primary)]">
                {!isStreaming
                  ? '—'
                  : !handDetected
                    ? 'Show hand to camera'
                    : stableMudra || 'Hold gesture steady...'}
              </p>
              <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
                Confidence:{' '}
                <span className="font-semibold text-[var(--text-primary)]">
                  {handDetected ? `${Math.round(confidence * 100)}%` : '0%'}
                </span>
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[var(--bg-card)] p-7 shadow-[var(--shadow-soft)]">
            <h2 className="text-xs font-medium tracking-widest uppercase text-[var(--text-muted)]">
              Top 3 Candidates
            </h2>

            {top3.length === 0 ? (
              <p className="mt-4 text-sm text-[var(--text-secondary)]">
                Waiting for hand detection...
              </p>
            ) : (
              <ul className="mt-4 space-y-3.5">
                {top3.map((item) => {
                  const pct = Math.round(item.confidence * 100);
                  return (
                    <li key={item.class_name}>
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-[var(--text-primary)]">
                          {item.class_name}
                        </span>
                        <span className="text-xs text-[var(--text-secondary)]">{pct}%</span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--border-subtle)]">
                        <div
                          className="h-full rounded-full bg-[var(--accent-terracotta)] transition-all duration-200"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
