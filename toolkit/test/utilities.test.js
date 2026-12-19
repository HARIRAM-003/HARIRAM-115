import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatDuration,
  isLeapYear,
  daysBetween,
  toIsoDate,
  isEmail,
  isUrl,
  isValidJson,
  isStrongPassword,
  chunk,
  unique,
  groupBy,
  flatten,
  pick,
  omit,
  deepClone,
  isEmptyObject,
  clamp,
  roundTo,
  average,
  median,
  truncate,
  capitalize,
  readingTimeMinutes,
  csvToArray,
  formatCurrency,
} from '../src/index.js';

test('date helpers format durations and dates accurately', () => {
  assert.equal(formatDuration(450), '450ms');
  assert.equal(formatDuration(65000), '1m 5s');
  assert.equal(formatDuration(3661000), '1h 1m 1s');
  assert.equal(isLeapYear(2024), true);
  assert.equal(isLeapYear(2026), false);
  assert.equal(daysBetween('2026-01-01', '2026-01-11'), 10);
  assert.equal(toIsoDate('2026-12-19T10:00:00.000Z'), '2026-12-19');
});

test('validation helpers validate common inputs', () => {
  assert.equal(isEmail('hariram@example.com'), true);
  assert.equal(isEmail('not-an-email'), false);
  assert.equal(isUrl('https://github.com/HARIRAM-003'), true);
  assert.equal(isUrl('ftp://invalid-protocol.example'), false);
  assert.equal(isValidJson('{"ok":true}'), true);
  assert.equal(isValidJson('{bad json}'), false);
  assert.equal(isStrongPassword('Strong@123'), true);
  assert.equal(isStrongPassword('weak'), false);
});

test('array helpers transform collections properly', () => {
  assert.deepEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
  assert.deepEqual(unique([1, 2, 2, 3, 1]), [1, 2, 3]);
  assert.deepEqual(
    groupBy([{ role: 'dev' }, { role: 'qa' }, { role: 'dev' }], 'role'),
    { dev: [{ role: 'dev' }, { role: 'dev' }], qa: [{ role: 'qa' }] }
  );
  assert.deepEqual(flatten([1, [2, 3], [4]]), [1, 2, 3, 4]);
});

test('object helpers handle keys and cloning cleanly', () => {
  const sample = { id: 1, name: 'Hariram', secret: 'xyz' };
  assert.deepEqual(pick(sample, ['id', 'name']), { id: 1, name: 'Hariram' });
  assert.deepEqual(omit(sample, ['secret']), { id: 1, name: 'Hariram' });

  const original = { nested: { count: 1 } };
  const cloned = deepClone(original);
  cloned.nested.count = 2;
  assert.equal(original.nested.count, 1);

  assert.equal(isEmptyObject({}), true);
  assert.equal(isEmptyObject([]), false);
});

test('math helpers compute bounds and statistics', () => {
  assert.equal(clamp(15, 0, 10), 10);
  assert.equal(clamp(-5, 0, 10), 0);
  assert.equal(roundTo(3.14159, 2), 3.14);
  assert.equal(average([10, 20, 30]), 20);
  assert.equal(median([1, 3, 5, 7]), 4);
  assert.equal(median([5, 1, 9]), 5);
});

test('extended text and format helpers work correctly', () => {
  assert.equal(truncate('Hello World Toolkit', 10), 'Hello W...');
  assert.equal(capitalize('hariram'), 'Hariram');
  assert.equal(readingTimeMinutes('one two three four'), 1);

  const parsed = csvToArray('name,role\n"Hariram, V",Developer\nAlice,Tester');
  assert.deepEqual(parsed, [
    { name: 'Hariram, V', role: 'Developer' },
    { name: 'Alice', role: 'Tester' },
  ]);

  assert.ok(formatCurrency(1500, 'USD', 'en-US').includes('1,500.00'));
});
