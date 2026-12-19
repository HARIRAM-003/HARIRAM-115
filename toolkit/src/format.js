/**
 * Data serialization and formatting helpers.
 */

export function arrayToCsv(items) {
  if (!Array.isArray(items) || items.length === 0) return '';
  const headers = Object.keys(items[0]);
  const rows = [headers.join(',')];

  for (const item of items) {
    const row = headers.map(h => JSON.stringify(item[h] ?? '')).join(',');
    rows.push(row);
  }
  return rows.join('\n');
}

export function prettyPrintJson(obj) {
  return JSON.stringify(obj, null, 2);
}

export function csvToArray(csv) {
  if (typeof csv !== 'string' || !csv.trim()) return [];
  const lines = csv.trim().split(/\r?\n/);
  if (lines.length < 2) return [];
  const parseLine = line => {
    const values = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"') {
        if (inQuotes && line[i + 1] === '"') {
          current += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (char === ',' && !inQuotes) {
        values.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    values.push(current.trim());
    return values;
  };

  const headers = parseLine(lines[0]);
  return lines.slice(1).filter(Boolean).map(line => {
    const values = parseLine(line);
    return headers.reduce((entry, header, index) => {
      entry[header] = values[index] ?? '';
      return entry;
    }, {});
  });
}

export function formatCurrency(amount, currency = 'INR', locale = 'en-IN') {
  if (!Number.isFinite(amount)) {
    throw new Error('Amount must be a finite number');
  }
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount);
}
