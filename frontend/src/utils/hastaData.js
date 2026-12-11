import hastaCatalog from '../data/asamyuta_hastas_bharatanatyam.json';

/**
 * Explicit mapping from the 30 trained SVM dataset labels to the 28 canonical
 * Abhinayadarpana hasta IDs in asamyuta_hastas_bharatanatyam.json.
 * Note: Katakamukha_1, Katakamukha_2, and Katakamukha_3 map to 'katakamukha'.
 */
export const MODEL_CLASS_TO_HASTA_ID = {
  '1-Pataka': 'pataka',
  '2-Tripataka': 'tripataka',
  '3-Ardhapataka': 'ardhapataka',
  '4-Kartharimukha': 'kartarimukha',
  '5-Mayura': 'mayura',
  '6-Ardhachandra': 'ardhachandra',
  '7-Arala': 'arala',
  '8-Shukatunda': 'shukatunda',
  '9-Mushti': 'mushti',
  '10-Shikara': 'shikhara',
  '11-Kapitta': 'kapittha',
  '12-Katakamukha_1': 'katakamukha',
  '13-Katakamukha_2': 'katakamukha',
  '14-Katakamukha_3': 'katakamukha',
  '15-Suchi': 'suchi',
  '16-Chandrakala': 'chandrakala',
  '17-Padmakosha': 'padmakosha',
  '18-Sarpashirasha': 'sarpashirsha',
  '19-Mrugashirsha': 'mrigashirsha',
  '20-Simhamukha': 'simhamukha',
  '21-Kangula': 'kangula',
  '22-Alapadma': 'alapadma',
  '23-Chathura': 'chatura',
  '24-Bhramara': 'bhramara',
  '25-Hamsassya': 'hamsasya',
  '26-Hamsapaksha': 'hamsapaksha',
  '27-Samdamsha': 'sandamsha',
  '28-Mukula': 'mukula',
  '29-Tamrachuda': 'tamrachuda',
  '30-Trishula': 'trishula',
};

const HASTA_BY_ID = Object.fromEntries(
  (hastaCatalog.hastas || []).map((entry) => [entry.id, entry])
);

export const HASTA_EMOJI_MAP = {
  pataka: '✋',
  tripataka: '🇮🇳',
  ardhapataka: '🍂',
  kartarimukha: '✌️',
  mayura: '🦚',
  ardhachandra: '🌙',
  arala: '🍯',
  shukatunda: '🦜',
  mushti: '✊',
  shikhara: '👍',
  kapittha: '🍏',
  katakamukha: '💍',
  suchi: '☝️',
  chandrakala: '🌙',
  padmakosha: '🪷',
  sarpashirsha: '🐍',
  mrigashirsha: '🦌',
  simhamukha: '🦁',
  kangula: '🪷',
  alapadma: '🪷',
  chatura: '👀',
  bhramara: '🐝',
  hamsasya: '🦢',
  hamsapaksha: '🦢',
  sandamsha: '🗜️',
  mukula: '🌷',
  tamrachuda: '🐓',
  trishula: '🔱',
};

export function getEmojiForMudra(mudra) {
  if (!mudra) return null;
  const canonicalId = MODEL_CLASS_TO_HASTA_ID[mudra.datasetLabel];
  if (!canonicalId) return null;
  return HASTA_EMOJI_MAP[canonicalId] || null;
}

export function getHastaForMudra(mudra) {
  if (!mudra) return null;
  const canonicalId = MODEL_CLASS_TO_HASTA_ID[mudra.datasetLabel];
  if (!canonicalId) return null;
  return HASTA_BY_ID[canonicalId] || null;
}

export function formatTraditionalUses(uses) {
  if (!uses) return 'Content coming soon';
  if (Array.isArray(uses)) {
    return uses.length > 0 ? uses.join(', ') : 'Content coming soon';
  }
  return String(uses);
}
