/**
 * Object manipulation utility helpers.
 */

export function pick(obj, keys) {
  if (!obj || typeof obj !== 'object' || !Array.isArray(keys)) return {};
  const result = {};
  for (const key of keys) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      result[key] = obj[key];
    }
  }
  return result;
}

export function omit(obj, keys) {
  if (!obj || typeof obj !== 'object') return {};
  const excluded = new Set(Array.isArray(keys) ? keys : []);
  const result = {};
  for (const key of Object.keys(obj)) {
    if (!excluded.has(key)) {
      result[key] = obj[key];
    }
  }
  return result;
}

export function deepClone(value) {
  return structuredClone(value);
}

export function isEmptyObject(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return false;
  return Object.keys(obj).length === 0;
}
