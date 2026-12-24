import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, ArrowRight, Camera, CheckCircle2, Hand, Scan, Volume2, VolumeX } from 'lucide-react';
import mudrasData from '../data/mudras.json';
import { getEmojiForMudra } from '../utils/hastaData';
import { playMudraAudio, stopMudraAudio } from '../utils/mudraAudioPlayer';
import { GoldDivider } from './Ornaments';
import CompactCameraPanel from './CompactCameraPanel';
import AllMudraConfidences from './AllMudraConfidences';
import Breadcrumb from './Breadcrumb';
import PronounceButton from './PronounceButton';

export default function IdentifyMudraPanel({ onSelectMudra, onNavigate }) {
  const [recState, setRecState] = useState({
    isStreaming: false,
    handDetected: false,
    recognisedMudra: null,
    statusMessage: 'Start your camera and show any supported Asamyutha Hasta.',
    allPredictions: [],
  });

  const [flashActive, setFlashActive] = useState(false);
  const [badgeMudra, setBadgeMudra] = useState(null);
  const [autoPronounce, setAutoPronounce] = useState(true);
  const lastTriggeredRef = useRef(null);

  useEffect(() => () => stopMudraAudio(), []);

  const matchedMudra = useMemo(() => {
    if (!recState.recognisedMudra) return null;
    return mudrasData.find((m) => m.datasetLabel === recState.recognisedMudra) || null;
  }, [recState.recognisedMudra]);

  const matchedEmoji = useMemo(() => getEmojiForMudra(matchedMudra), [matchedMudra]);

  useEffect(() => {
    if (!recState.recognisedMudra) {
      lastTriggeredRef.current = null;
      return;
    }
    if (recState.recognisedMudra === lastTriggeredRef.current) return;

    lastTriggeredRef.current = recState.recognisedMudra;
    const found = mudrasData.find((m) => m.datasetLabel === recState.recognisedMudra);
    const spokenName = found ? found.displayName : recState.recognisedMudra;
    setBadgeMudra(spokenName);
    setFlashActive(true);
    if (autoPronounce) {
      playMudraAudio(recState.recognisedMudra);
    }

    const flashTimer = setTimeout(() => setFlashActive(false), 450);
    const badgeTimer = setTimeout(() => setBadgeMudra(null), 2000);
    return () => {
      clearTimeout(flashTimer);
      clearTimeout(badgeTimer);
    };
  }, [recState.recognisedMudra, autoPronounce]);

  const topConfidencePct = useMemo(() => {
    if (!recState.handDetected || !recState.allPredictions?.length) return 0;
    return Math.round((recState.allPredictions[0]?.confidence || 0) * 100);
  }, [recState.handDetected, recState.allPredictions]);

  const visualState = !recState.isStreaming
    ? 'idle'
    : !recState.handDetected
    ? 'no-hand'
    : recState.recognisedMudra
    ? 'stable'
    : 'uncertain';

  const cameraFrameClass =
    visualState === 'stable'
      ? 'ring-2 ring-emerald-500/85 shadow-[0_0_24px_rgba(16,185,129,0.25)]'
      : visualState === 'uncertain'
      ? 'ring-1 ring-amber-400/75'
      : visualState === 'no-hand'
      ? 'ring-2 ring-rose-500/80'
      : '';

  return (
    <section
      className="relative px-6 pt-3 pb-8 sm:pt-4 sm:pb-10 lg:px-10"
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
          items={[{ label: 'Home', page: 'home' }, { label: 'Identify a Mudra' }]}
          onNavigate={onNavigate}
        />

        {/* Compact Page Introduction */}
        <div className="text-center">
          <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#8C6A2E]">
            Open-Camera Recognition
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[#481522] sm:text-4xl">
            Identify a Mudra
          </h1>
          <p className="mx-auto mt-1 max-w-xl text-xs text-[#39241B]/80 sm:text-sm">
            Show any supported Bharatanatyam Asamyutha Hasta to your camera.
          </p>
          <GoldDivider className="my-2.5" />
        </div>

        {/* Two-Column Workspace */}
        <div className="mt-5 grid items-stretch gap-7 lg:grid-cols-12">
          {/* LEFT COLUMN: LIVE CAMERA (58%) */}
          <div className="flex flex-col lg:col-span-7">
            <div className="heritage-frame flex flex-1 flex-col justify-between rounded-2xl bg-[#263D30] p-4 text-[#FFF5E4] shadow-[var(--shadow-soft)]">
              <CompactCameraPanel
                onStateChange={setRecState}
                promptText="Click Start Camera and show any Asamyutha Hasta."
                frameClassName={cameraFrameClass}
                overlaySlot={
                  (flashActive || badgeMudra) && (
                    <div
                      className={`pointer-events-none absolute inset-0 z-25 flex items-end justify-center p-3 transition-colors duration-300 ${
                        flashActive ? 'bg-emerald-500/20 ring-2 ring-inset ring-emerald-400' : ''
                      }`}
                    >
                      {badgeMudra && (
                        <div className="rounded-xl border border-emerald-400/60 bg-[#17261E]/90 px-4 py-2 text-center text-[#FFF5E4] shadow-lg backdrop-blur-xs">
                          <p className="text-[10px] font-semibold tracking-widest uppercase text-emerald-300">
                            Mudra Recognised!
                          </p>
                          <p className="font-serif text-lg font-semibold text-[#FFF5E4]">
                            {badgeMudra}
                          </p>
                          <p className="text-[11px] text-[#FFF5E4]/80">
                            Your hand gesture matches {badgeMudra}.
                          </p>
                        </div>
                      )}
                    </div>
                  )
                }
              />
              <div className="mt-3 flex items-center justify-between gap-2 px-1">
                <p className="text-xs text-[#FFF5E4]/80">
                  Keep your hand fully visible and hold the gesture steady.
                </p>
                <button
                  type="button"
                  onClick={() => setAutoPronounce((prev) => !prev)}
                  aria-pressed={autoPronounce}
                  aria-label={autoPronounce ? 'Disable automatic pronunciation' : 'Enable automatic pronunciation'}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#C5A15A]/60 bg-[#1A2920] px-3 py-1 text-[11px] font-medium text-[#FFF5E4] transition-colors hover:bg-[#C5A15A]/20"
                >
                  {autoPronounce ? (
                    <Volume2 className="h-3.5 w-3.5 text-[#D9AE54]" />
                  ) : (
                    <VolumeX className="h-3.5 w-3.5 text-[#FFF5E4]/60" />
                  )}
                  <span>{autoPronounce ? 'Auto Voice: ON' : 'Auto Voice: OFF'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: RECOGNITION RESULTS (42%) */}
          <div className="flex flex-col lg:col-span-5">
            {!recState.isStreaming ? (
              <div className="heritage-frame flex flex-1 flex-col justify-between rounded-2xl bg-[#FFF5E4] p-6 shadow-[var(--shadow-soft)]">
                <div>
                  <h2 className="font-serif text-2xl font-semibold text-[#481522]">
                    Recognise a Mudra
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#39241B]/80 sm:text-sm">
                    Follow these simple steps to identify your hand gesture.
                  </p>

                  <div className="mt-5 space-y-4">
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C5A15A]/60 bg-[#F3EBDD] text-[#481522]">
                        <Camera className="h-4 w-4" />
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-[#481522]">
                          Step 1 — Start your camera
                        </h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#39241B]/85">
                          Allow camera access and position yourself in front of the camera.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C5A15A]/60 bg-[#F3EBDD] text-[#481522]">
                        <Hand className="h-4 w-4" />
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-[#481522]">
                          Step 2 — Show a hand gesture
                        </h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#39241B]/85">
                          Make any Bharatanatyam Asamyuta Hasta and keep your hand clearly visible.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C5A15A]/60 bg-[#F3EBDD] text-[#481522]">
                        <Scan className="h-4 w-4" />
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-[#481522]">
                          Step 3 — See the result
                        </h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#39241B]/85">
                          Mudra identifies your gesture and displays its name and confidence percentage.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-[#C5A15A]/45 bg-[#F3EBDD]/80 px-4 py-3">
                  <p className="text-xs leading-relaxed text-[#39241B]/90">
                    <strong className="font-semibold text-[#481522]">Helpful tip:</strong> Keep your
                    fingers visible, avoid covering your hand and hold the gesture steady for a moment.
                  </p>
                </div>
              </div>
            ) : (
              <div className="heritage-frame flex flex-1 flex-col rounded-2xl bg-[#FFF5E4] p-5 shadow-[var(--shadow-soft)]">
                {/* Visual State Banner */}
                <div
                  className={`rounded-xl border px-4 py-3 ${
                    visualState === 'stable'
                      ? 'border-emerald-500/50 bg-emerald-950/90 text-[#FFF5E4]'
                      : visualState === 'uncertain'
                      ? 'border-amber-500/50 bg-amber-950/85 text-[#FFF5E4]'
                      : 'border-rose-500/50 bg-rose-950/90 text-[#FFF5E4]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {visualState === 'stable' && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                      )}
                      {visualState === 'uncertain' && (
                        <AlertCircle className="h-5 w-5 shrink-0 text-amber-300" />
                      )}
                      {visualState === 'no-hand' && (
                        <Hand className="h-5 w-5 shrink-0 text-rose-300" />
                      )}
                      <span className="text-[11px] font-semibold tracking-wider uppercase">
                        {visualState === 'stable'
                          ? 'Hand Detected · Stable Match'
                          : visualState === 'uncertain'
                          ? 'Hand Detected · Analysing'
                          : 'No Hand Detected'}
                      </span>
                    </div>
                    {recState.handDetected && (
                      <span className="text-xs font-semibold text-[#D9AE54]">
                        Model confidence: {topConfidencePct}%
                      </span>
                    )}
                  </div>

                  <div className="mt-1.5 flex flex-wrap items-center gap-2.5">
                    <p className="font-serif text-2xl font-semibold text-[#FFF5E4]">
                      {matchedMudra
                        ? matchedMudra.displayName
                        : visualState === 'no-hand'
                        ? 'Show hand to camera'
                        : 'Hold your hand steady...'}
                    </p>
                    {matchedMudra && matchedEmoji && (
                      <span className="text-xl" aria-hidden="true">
                        {matchedEmoji}
                      </span>
                    )}
                    {matchedMudra && (
                      <PronounceButton
                        name={matchedMudra.displayName}
                        className="border-[#C5A15A]/70 bg-[#FFF5E4] text-[#481522]"
                      />
                    )}
                  </div>

                  {recState.handDetected && (
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-black/30">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          visualState === 'stable' ? 'bg-emerald-400' : 'bg-amber-300'
                        }`}
                        style={{ width: `${topConfidencePct}%` }}
                      />
                    </div>
                  )}

                  <p className="mt-2 text-xs text-[#FFF5E4]/85">
                    {visualState === 'no-hand'
                      ? 'Position your hand clearly in the frame with even lighting.'
                      : recState.statusMessage}
                  </p>

                  {matchedMudra && (
                    <button
                      type="button"
                      onClick={() => onSelectMudra(matchedMudra)}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#C5A15A] px-4 py-1.5 text-xs font-semibold text-[#39241B] hover:opacity-90"
                    >
                      Explore this Mudra
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                {/* All 30 Mudra Matches */}
                <AllMudraConfidences predictions={recState.allPredictions} />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
