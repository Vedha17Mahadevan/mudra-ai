/**
 * Central mapping of all 30 Mudra model classes and display names
 * to their approved pre-generated WAV recordings in /audio/mudras/.
 */

export const MUDRA_AUDIO_FILES = {
  '1-Pataka': '/audio/mudras/pataka.wav',
  '2-Tripataka': '/audio/mudras/tripataka.wav',
  '3-Ardhapataka': '/audio/mudras/ardhapataka.wav',
  '4-Kartharimukha': '/audio/mudras/kartharimukha.wav',
  '5-Mayura': '/audio/mudras/mayura.wav',
  '6-Ardhachandra': '/audio/mudras/ardhachandra.wav',
  '7-Arala': '/audio/mudras/arala.wav',
  '8-Shukatunda': '/audio/mudras/shukatunda.wav',
  '9-Mushti': '/audio/mudras/mushti.wav',
  '10-Shikara': '/audio/mudras/shikara.wav',
  '11-Kapitta': '/audio/mudras/kapitta.wav',
  '12-Katakamukha_1': '/audio/mudras/katakamukha.wav',
  '13-Katakamukha_2': '/audio/mudras/katakamukha.wav',
  '14-Katakamukha_3': '/audio/mudras/katakamukha.wav',
  '15-Suchi': '/audio/mudras/suchi.wav',
  '16-Chandrakala': '/audio/mudras/chandrakala.wav',
  '17-Padmakosha': '/audio/mudras/padmakosha.wav',
  '18-Sarpashirasha': '/audio/mudras/sarpashirasha.wav',
  '19-Mrugashirsha': '/audio/mudras/mrugashirsha.wav',
  '20-Simhamukha': '/audio/mudras/simhamukha.wav',
  '21-Kangula': '/audio/mudras/kangula.wav',
  '22-Alapadma': '/audio/mudras/alapadma.wav',
  '23-Chathura': '/audio/mudras/chathura.wav',
  '24-Bhramara': '/audio/mudras/bhramara.wav',
  '25-Hamsassya': '/audio/mudras/hamsassya.wav',
  '26-Hamsapaksha': '/audio/mudras/hamsapaksha.wav',
  '27-Samdamsha': '/audio/mudras/samdamsha.wav',
  '28-Mukula': '/audio/mudras/mukula.wav',
  '29-Tamrachuda': '/audio/mudras/tamrachuda.wav',
  '30-Trishula': '/audio/mudras/trishula.wav',
};

const NORMALIZED_MAP = (() => {
  const map = new Map();
  for (const [datasetLabel, path] of Object.entries(MUDRA_AUDIO_FILES)) {
    map.set(datasetLabel.toLowerCase(), path);
    // Strip leading "N-" prefix (e.g. "1-Pataka" -> "pataka")
    const withoutPrefix = datasetLabel.replace(/^\d+-/, '').toLowerCase();
    map.set(withoutPrefix, path);
  }
  // Display-name aliases for Katakamukha variants
  map.set('katakamukha', '/audio/mudras/katakamukha.wav');
  map.set('katakamukha (1)', '/audio/mudras/katakamukha.wav');
  map.set('katakamukha (2)', '/audio/mudras/katakamukha.wav');
  map.set('katakamukha (3)', '/audio/mudras/katakamukha.wav');

  // Scholarly / IAST spelling aliases from hastaData.js (after diacritic stripping)
  const aliases = {
    kartarimukha: '/audio/mudras/kartharimukha.wav',
    ardhacandra: '/audio/mudras/ardhachandra.wav',
    sukatunda: '/audio/mudras/shukatunda.wav',
    musti: '/audio/mudras/mushti.wav',
    sikhara: '/audio/mudras/shikara.wav',
    kapittha: '/audio/mudras/kapitta.wav',
    suci: '/audio/mudras/suchi.wav',
    candrakala: '/audio/mudras/chandrakala.wav',
    padmakosa: '/audio/mudras/padmakosha.wav',
    sarpasirsa: '/audio/mudras/sarpashirasha.wav',
    sarpashirsha: '/audio/mudras/sarpashirasha.wav',
    mrgasirsa: '/audio/mudras/mrugashirsha.wav',
    mrigashirsha: '/audio/mudras/mrugashirsha.wav',
    catura: '/audio/mudras/chathura.wav',
    hamsasya: '/audio/mudras/hamsassya.wav',
    hamsapaksa: '/audio/mudras/hamsapaksha.wav',
    sandamsa: '/audio/mudras/samdamsha.wav',
    sandamsha: '/audio/mudras/samdamsha.wav',
    tamracuda: '/audio/mudras/tamrachuda.wav',
    trisula: '/audio/mudras/trishula.wav',
  };
  for (const [k, v] of Object.entries(aliases)) {
    map.set(k, v);
  }
  return map;
})();

export function getMudraAudioPath(identifier) {
  if (!identifier || typeof identifier !== 'string') return null;
  const ascii = identifier
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase();
  return NORMALIZED_MAP.get(ascii) || null;
}
