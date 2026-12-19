/**
 * Array and collection utility helpers.
 */

export function chunk(items, size) {
  if (!Array.isArray(items) || !Number.isInteger(size) || size <= 0) {
    return [];
  }
  const result = [];
  for (let i = 0; i < items.length; i += size) {
    result.push(items.slice(i, i + size));
  }
  return result;
}

export function unique(items) {
  if (!Array.isArray(items)) return [];
  return [...new Set(items)];
}

export function groupBy(items, keySelector) {
  if (!Array.isArray(items)) return {};
  return items.reduce((acc, item) => {
    const key = typeof keySelector === 'function' ? keySelector(item) : item?.[keySelector];
    const groupKey = String(key);
    if (!acc[groupKey]) {
      acc[groupKey] = [];
    }
    acc[groupKey].push(item);
    return acc;
  }, {});
}

export function flatten(items, depth = 1) {
  if (!Array.isArray(items)) return [];
  return items.flat(depth);
}
