import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const page = await readFile(new URL('../index.html', import.meta.url), 'utf8');

test('provides the Raven Series page structure and essential reader paths', () => {
  assert.match(page, /<html lang="en">/);
  assert.match(page, /<main>/);
  assert.match(page, /id="books"/);
  assert.match(page, /id="about"/);
  assert.match(page, /The Awakening of the Raven/);
  assert.match(page, /The \(Re\)Awakening of the Raven: Charlotte's Version/);
  assert.match(page, /https:\/\/www\.amazon\.com\/gp\/product\/B0DMQ8HX48/);
  assert.match(page, /https:\/\/www\.amazon\.com\/dp\/B0H9ZGJHDZ/);
  assert.match(page, /mailto:fredellis52%40gmail\.com/);
  assert.match(page, /C &amp; F Outdoors Adventures/);
});

test('uses safe external purchase links and visible image replacement notes', () => {
  assert.match(page, /target="_blank" rel="noreferrer"/);
  assert.match(page, /Temporary book-cover artwork/);
  assert.match(page, /Temporary author portrait/);
});
