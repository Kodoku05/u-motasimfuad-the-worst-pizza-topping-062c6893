import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';

const entry = "Try our warm gas-station sushi pizza: extra mayo, one brave pickle, and a waiver that calls your stomach 'the adventurous type.'";

// Count Unicode code points, matching the text gate rather than UTF-8 bytes.
const characterCount = [...entry].length;
assert(characterCount >= 1 && characterCount <= 200, 'The entry must contain 1–200 characters.');
assert(entry.trim().length > 0, 'The entry must not be blank.');
assert(!/[\r\n\u0085\u2028\u2029]/u.test(entry), 'The entry must be one line.');

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', entry, 'utf8');
