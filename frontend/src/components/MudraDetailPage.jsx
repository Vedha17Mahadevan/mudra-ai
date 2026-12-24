import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, XCircle } from 'lucide-react';
import mudrasData from '../data/mudras.json';
import { formatTraditionalUses, getEmojiForMudra, getHastaForMudra } from '../utils/hastaData';
import CompactCameraPanel from './CompactCameraPanel';
import Breadcrumb from './Breadcrumb';
import PronounceButton from './PronounceButton';
import ViniyogaModalButton from './ViniyogaModal';

export default function MudraDetailPage({ mudra, onBack, onNavigate }) {
  const [recState, setRecState] = useState({
    isStreaming: false,
    handDetected: false,
    recognisedMudra: null,
    statusMessage: 'Waiting for camera. Click Start Camera to begin.',
    allPredictions: [],
  });

  const targetProbability = useMemo(() => {
    if (!recState.handDetected || !recState.allPredictions?.length) return 0;
    const found = recState.allPredictions.find((p) => p.class_name === mudra.datasetLabel);
    return found ? Math.round((found.confidence || 0) * 100) : 0;
  }, [recState.handDetected, recState.allPredictions, mudra.datasetLabel]);

  const detectedDisplayName = useMemo(() => {
    if (!recState.recognisedMudra) return null;
    const match = mudrasData.find((m) => m.datasetLabel === recState.recognisedMudra);
    return match ? match.displayName : recState.recognisedMudra;
  }, [recState.recognisedMudra]);

  const hastaInfo = useMemo(() => getHastaForMudra(mudra), [mudra]);
  const emoji = useMemo(() => getEmojiForMudra(mudra), [mudra]);
  const displayTitle = hastaInfo?.displayName || mudra.displayName;
  const pronunciationText = hastaInfo?.pronunciation || mudra.pronunciation || 'Content coming soon';
  const meaningText = hastaInfo?.meaning || 'Content coming soon';
  const usesText = formatTraditionalUses(hastaInfo?.traditionalUses);
  const positioningText = hastaInfo?.handPositioning || 'Content coming soon';
  const [flashKind, setFlashKind] = useState(null); // 'correct' | 'incorrect' | null
  const [badgeInfo, setBadgeInfo] = useState(null);
  const lastTriggeredRef = useRef(null);

  useEffect(() => {
    if (!recState.recognisedMudra) {
      lastTriggeredRef.current = null;
      return;
    }
    if (recState.recognisedMudra === lastTriggeredRef.current) return;

    lastTriggeredRef.current = recState.recognisedMudra;
    const isCorrect = recState.recognisedMudra === mudra.datasetLabel;
    const detectedName =
      mudrasData.find((m) => m.datasetLabel === recState.recognisedMudra)?.displayName ||
      recState.recognisedMudra;

    setFlashKind(isCorrect ? 'correct' : 'incorrect');
    setBadgeInfo({ isCorrect, detectedName });

    const flashTimer = setTimeout(() => setFlashKind(null), 450);
    const badgeTimer = setTimeout(() => setBadgeInfo(null), 2000);
    return () => {
      clearTimeout(flashTimer);
      clearTimeout(badgeTimer);
    };
  }, [recState.recognisedMudra, mudra.datasetLabel]);

  const statusKind = !recState.isStreaming
    ? 'idle'
    : !recState.handDetected
    ? 'uncertain'
    : recState.recognisedMudra === mudra.datasetLabel
    ? 'correct'
    : recState.recognisedMudra
    ? 'incorrect'
    : 'uncertain';

  const cameraFrameClass =
    statusKind === 'correct'
      ? 'ring-2 ring-emerald-500/85 shadow-[0_0_24px_rgba(16,185,129,0.28)]'
      : statusKind === 'incorrect'
      ? 'ring-2 ring-rose-500/85 shadow-[0_0_24px_rgba(244,63,94,0.28)]'
      : statusKind === 'uncertain'
      ? 'ring-1 ring-amber-400/70'
      : '';

  return (
    <section
      className="relative min-h-[calc(100vh-140px)] px-6 pt-3 pb-6 sm:pt-4 sm:pb-8 lg:px-10"
      style={{
        backgroundImage: "url('/images/bg1.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[#F3EBDD]/45" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <Breadcrumb
          items={[
            { label: 'Home', page: 'home' },
            { label: 'Bharatanatyam', page: 'bharatanatyam' },
            { label: 'Asamyutha Hastas', page: 'library' },
            { label: displayTitle },
          ]}
          onNavigate={onNavigate}
        />

        <div className="grid items-stretch gap-7 lg:grid-cols-12">
          {/* LEFT COLUMN: LEARN THE MUDRA + PRACTICE GUIDE */}
          <div className="flex h-full min-h-0 flex-col gap-5 lg:col-span-6">
            <div className="heritage-frame grid flex-1 items-center gap-5 rounded-2xl bg-[#FFF5E4] p-5 shadow-[var(--shadow-soft)] sm:grid-cols-12">
              <div className="sm:col-span-5">
                <div className="overflow-hidden rounded-xl border border-[#C5A15A]/60 bg-[#481522] p-2">
                  <img
                    src={mudra.image}
                    alt={`${mudra.displayName} reference`}
                    className="aspect-[3/4] w-full rounded-lg object-cover"
                  />
                </div>
              </div>

              <div className="sm:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="font-serif text-3xl font-semibold text-[#481522] sm:text-4xl">
                    {displayTitle}
                  </h1>
                  {emoji && (
                    <span className="text-xl sm:text-2xl" aria-hidden="true">
                      {emoji}
                    </span>
                  )}
                  <PronounceButton name={displayTitle} />
                </div>

                <dl className="mt-3.5 space-y-2.5 text-sm">
                  <div>
                    <dt className="font-semibold text-[#481522]">Pronunciation</dt>
                    <dd className="italic text-[#39241B]/85">{pronunciationText}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#481522]">Meaning</dt>
                    <dd className="text-[#39241B]/85">{meaningText}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#481522]">Traditional Uses</dt>
                    <dd className="text-[#39241B]/85">{usesText}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#481522]">Hand Positioning</dt>
                    <dd className="text-[#39241B]/85">{positioningText}</dd>
                  </div>
                </dl>

                <ViniyogaModalButton
                  hastaId={mudra.datasetLabel}
                  hastaName={displayTitle}
                />
              </div>
            </div>

            {/* Compact Practice Guide */}
            <div className="heritage-frame rounded-2xl bg-[#FFF5E4] p-5 shadow-[var(--shadow-soft)]">
              <h2 className="font-serif text-xl font-semibold text-[#481522]">
                Practice Guide
              </h2>
              <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#39241B]/85">
                <li>• Centre your hand in the camera frame against a clear background.</li>
                <li>• Hold {mudra.displayName} steady for a moment so the landmarks stabilise.</li>
                <li>• Ensure even lighting so all five fingers remain clearly visible.</li>
              </ul>
            </div>
          </div>

          {/* RIGHT COLUMN: PRACTISE WITH CAMERA + IMMEDIATE TARGET FEEDBACK */}
          <div className="flex h-full min-h-0 lg:col-span-6">
            <div className="heritage-frame flex flex-1 flex-col justify-between rounded-2xl bg-[#263D30] p-4 text-[#FFF5E4] shadow-[var(--shadow-soft)]">
              <h2 className="text-center font-serif text-xl font-semibold text-[#D9AE54]">
                Practise with Camera
              </h2>

              <div className="mt-3">
                <CompactCameraPanel
                  onStateChange={setRecState}
                  promptText={`Click Start Camera to practise ${mudra.displayName}.`}
                  frameClassName={cameraFrameClass}
                  overlaySlot={
                    (flashKind || badgeInfo) && (
                      <div
                        className={`pointer-events-none absolute inset-0 z-25 flex items-end justify-center p-3 transition-colors duration-300 ${
                          flashKind === 'correct'
                            ? 'bg-emerald-500/20 ring-2 ring-inset ring-emerald-400'
                            : flashKind === 'incorrect'
                            ? 'bg-rose-500/20 ring-2 ring-inset ring-rose-400'
                            : ''
                        }`}
                      >
                        {badgeInfo && (
                          <div
                            className={`rounded-xl border px-4 py-2 text-center text-[#FFF5E4] shadow-lg backdrop-blur-xs ${
                              badgeInfo.isCorrect
                                ? 'border-emerald-400/60 bg-emerald-950/90'
                                : 'border-rose-400/60 bg-rose-950/90'
                            }`}
                          >
                            <p className="font-serif text-base font-semibold">
                              {badgeInfo.isCorrect
                                ? `Correct! ${displayTitle} recognised.`
                                : 'Different mudra detected.'}
                            </p>
                            {!badgeInfo.isCorrect && (
                              <p className="text-[11px] text-rose-200">
                                {badgeInfo.detectedName} detected. Try adjusting your fingers to match {displayTitle}.
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    )
                  }
                />
              </div>

              {/* Target-Specific Feedback Panel (Visible without scrolling) */}
              <div
                className={`mt-3 rounded-xl border px-4 py-3 transition-colors ${
                  statusKind === 'correct'
                    ? 'border-emerald-400/60 bg-emerald-950/70'
                    : statusKind === 'incorrect'
                    ? 'border-rose-400/60 bg-rose-950/70'
                    : 'border-[#C5A15A]/50 bg-[#481522]'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {statusKind === 'correct' && (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                    )}
                    {statusKind === 'incorrect' && (
                      <XCircle className="h-5 w-5 shrink-0 text-rose-400" />
                    )}
                    {statusKind === 'uncertain' && (
                      <AlertCircle className="h-5 w-5 shrink-0 text-[#D9AE54]" />
                    )}

                    <p className="font-serif text-xl font-semibold text-[#FFF5E4]">
                      {statusKind === 'idle'
                        ? `Ready to practise ${mudra.displayName}`
                        : statusKind === 'correct'
                        ? `Excellent! ${mudra.displayName} detected.`
                        : statusKind === 'incorrect'
                        ? `Not ${mudra.displayName}`
                        : 'Adjust your hand position'}
                    </p>
                  </div>

                  {recState.handDetected && (
                    <span className="shrink-0 text-xs font-semibold text-[#D9AE54]">
                      {mudra.displayName} match: {targetProbability}%
                    </span>
                  )}
                </div>

                {statusKind === 'incorrect' && detectedDisplayName && (
                  <p className="mt-1 text-xs font-medium text-rose-200">
                    Recognised: {detectedDisplayName}
                  </p>
                )}

                {recState.handDetected && (
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-black/30">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        statusKind === 'correct'
                          ? 'bg-emerald-400'
                          : statusKind === 'incorrect'
                          ? 'bg-rose-400'
                          : 'bg-[#D9AE54]'
                      }`}
                      style={{ width: `${targetProbability}%` }}
                    />
                  </div>
                )}

                <p className="mt-2 text-xs leading-relaxed text-[#FFF5E4]/85">
                  {statusKind === 'idle'
                    ? 'Start your camera to receive live feedback.'
                    : statusKind === 'correct'
                    ? `Well held! Your hand posture aligns with ${mudra.displayName}.`
                    : statusKind === 'incorrect'
                    ? `This looks like ${detectedDisplayName} rather than ${mudra.displayName}. Try adjusting your fingers and hand position to form ${mudra.displayName}.`
                    : recState.statusMessage}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
