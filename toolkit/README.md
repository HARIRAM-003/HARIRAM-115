# 🛠️ Hariram Developer Toolkit

A modular, zero-dependency Node.js utility toolkit for text transformations, secure cryptographic generation, and runtime performance diagnostics.

## Features

- **Text Manipulation:** Slug generation, camelCase to snake_case converter, truncation, capitalization, and reading-time analytics.
- **Crypto & Security:** Cryptographically secure password generation with custom lengths, SHA-256 token hashing, and UUID v4 generation.
- **System Monitoring:** OS memory breakdown, CPU metrics, and human-readable memory formatting.
- **Data Serialization:** Array to CSV, CSV to Array parsing, currency formatting, and JSON pretty printing.
- **Date & Time:** Duration formatting, leap-year detection, day-difference calculations, and ISO date formatting.
- **Validation:** Email, HTTP(S) URL, JSON string, and strong password checks.
- **Collections & Objects:** Array chunking, deduplication, grouping, flattening, object `pick`/`omit`, and deep cloning.
- **Math & Statistics:** Value clamping, precision rounding, mean, and median calculations.

## Usage

```javascript
import {
  slugify,
  generateSecurePassword,
  getSystemStats,
  formatDuration,
  isEmail,
  chunk,
  average,
} from './src/index.js';

console.log(slugify('My New Feature'));
console.log(generateSecurePassword(24));
console.log(getSystemStats());
console.log(formatDuration(125000));
console.log(isEmail('hariram@example.com'));
console.log(chunk([1, 2, 3, 4, 5], 2));
console.log(average([10, 20, 30]));
```

## Running Tests

```bash
npm test
```
