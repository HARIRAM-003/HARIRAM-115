/**
 * Text and string manipulation utility helpers.
 */

export function slugify(str) {
  if (!str) return '';
  return str
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
}

export function camelToSnake(str) {
  if (!str) return '';
  return str.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`).replace(/^_/, '');
}

export function snakeToCamel(str) {
  if (!str) return '';
  return str.replace(/(_\w)/g, m => m[1].toUpperCase());
}

export function wordStats(text) {
  if (!text || typeof text !== 'string') return { words: 0, characters: 0 };
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  return { words, characters: text.length };
}

export function truncate(text, maxLength = 80, suffix = '...') {
  if (typeof text !== 'string' || text.length <= maxLength) return text ?? '';
  if (maxLength <= suffix.length) return suffix.slice(0, maxLength);
  return text.slice(0, maxLength - suffix.length) + suffix;
}

export function capitalize(text) {
  if (typeof text !== 'string' || text.length === 0) return '';
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function readingTimeMinutes(text, wordsPerMinute = 200) {
  if (wordsPerMinute <= 0) return 0;
  const { words } = wordStats(text);
  return words === 0 ? 0 : Math.ceil(words / wordsPerMinute);
}
