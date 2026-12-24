import { getMudraAudioPath } from '../data/mudraAudio';

let currentAudio = null;
let currentOnEnded = null;

export function stopMudraAudio() {
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch {
      // Ignore cleanup errors
    }
    currentAudio = null;
  }
  if (currentOnEnded) {
    currentOnEnded();
    currentOnEnded = null;
  }
}

export async function playMudraAudio(identifier, { onPlay, onEnded, onBlocked } = {}) {
  const src = getMudraAudioPath(identifier);
  if (!src) return false;

  stopMudraAudio();

  try {
    const audio = new Audio(src);
    currentAudio = audio;
    currentOnEnded = onEnded || null;

    audio.addEventListener('ended', () => {
      if (currentAudio === audio) {
        currentAudio = null;
        currentOnEnded = null;
      }
      onEnded?.();
    });

    onPlay?.();
    await audio.play();
    return true;
  } catch (err) {
    if (currentAudio) currentAudio = null;
    currentOnEnded = null;
    onEnded?.();
    if (err?.name === 'NotAllowedError') {
      onBlocked?.();
    }
    return false;
  }
}
