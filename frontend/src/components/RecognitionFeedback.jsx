import React from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';

export default function RecognitionFeedback({
  isStreaming,
  handDetected,
  recognisedMudra,
  statusMessage,
  actionSlot,
}) {
  return (
    <div className="heritage-frame rounded-2xl bg-[var(--bg-elevated)] p-5 shadow-[var(--shadow-soft)]">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[var(--text-muted)]">
          Recognition Feedback
        </span>
        {recognisedMudra ? (
          <CheckCircle2 className="h-4 w-4 text-[var(--accent-forest)]" />
        ) : (
          <Sparkles className="h-4 w-4 text-[var(--accent-gold)]" />
        )}
      </div>

      <p className="mt-2 font-serif text-3xl font-medium text-[var(--text-primary)]">
        {recognisedMudra || '—'}
      </p>

      <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
        {!isStreaming && !recognisedMudra
          ? 'Start your camera to begin live gesture recognition.'
          : !handDetected && isStreaming
          ? 'No hand detected. Position your hand clearly in the frame.'
          : statusMessage}
      </p>

      {actionSlot && <div className="mt-4">{actionSlot}</div>}
    </div>
  );
}
