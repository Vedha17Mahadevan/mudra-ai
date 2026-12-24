import versesData from './asamyuta_hasta_viniyoga_verses.json';

const ALIASES = {
  kartharimukha: 'kartarimukha',
  shikara: 'shikhara',
  kapitta: 'kapittha',
  sarpashirasha: 'sarpashirsha',
  mrugashirsha: 'mrigashirsha',
  chathura: 'chatura',
  hamsassya: 'hamsasya',
  samdamsha: 'sandamsha',
};

const BY_ID = new Map(
  (versesData.hastas || []).map((h) => [h.id.toLowerCase(), h])
);

export function getViniyogaForHasta(identifier) {
  if (!identifier || typeof identifier !== 'string') return null;
  let key = identifier
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase()
    .replace(/^\d+-/, '')
    .replace(/_\d+$/, '')
    .replace(/\s*\(\d+\)$/, '');

  if (ALIASES[key]) {
    key = ALIASES[key];
  }
  return BY_ID.get(key) || null;
}
