/**
 * Browser Speech Synthesis utility for Mudra pronunciation.
 * Modular so recorded audio files can replace TTS in a future version.
 */

export function isSpeechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
}

export function speakMudraName(name) {
  if (!name || !isSpeechSupported()) return false;

  const synth = window.speechSynthesis;
  synth.cancel();

  const utterance = new SpeechSynthesisUtterance(name);
  const voices = synth.getVoices();
  const indianVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en-in'));
  if (indianVoice) {
    utterance.voice = indianVoice;
    utterance.lang = indianVoice.lang;
  } else {
    utterance.lang = 'en-IN';
  }
  utterance.rate = 0.92;

  synth.speak(utterance);
  return true;
}

export function stopPronunciation() {
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}
