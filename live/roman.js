// live/roman.js — Exact Roman numeral & readable Greek remaster formatter (Rider of the Nine Planes spec)
const ROMAN_TABLE = [
  [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
  [100, 'C'],  [90, 'XC'],  [50, 'L'],  [40, 'XL'],
  [10, 'X'],   [9, 'IX'],   [5, 'V'],   [4, 'IV'], [1, 'I'],
];

export function toRoman(n) {
  let num = Math.max(0, Math.floor(Number(n) || 0));
  if (!num) return '';
  let out = '';
  for (const [val, sym] of ROMAN_TABLE) {
    while (num >= val) { out += sym; num -= val; }
  }
  return out;
}

const GREEK_MAP = {
  A: 'α', a: 'α', 'ᴬ': 'α', 'α': 'α',
  B: 'β', b: 'β', 'ᴮ': 'β', 'β': 'β',
  G: 'γ', g: 'γ', 'ᴳ': 'γ', 'γ': 'γ',
};

export function formatGreekRemaster(remaster) {
  if (!remaster) return '';
  return GREEK_MAP[String(remaster).trim()] || String(remaster).trim();
}

export function formatReleaseBadge(releaseNo, remaster = '') {
  const rom = typeof releaseNo === 'number' ? toRoman(releaseNo) : String(releaseNo || '');
  const g = formatGreekRemaster(remaster);
  return g ? `[${rom}${g}]` : (rom ? `[${rom}]` : '');
}
