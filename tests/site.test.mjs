import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const page = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const awakeningAmazonUrl = 'https://www.amazon.com/gp/product/B0DMQ8HX48';
const reawakeningAmazonUrl = 'https://www.amazon.com/dp/B0H9ZGJHDZ';
const anchorTags = [...page.matchAll(/<a\b[^>]*>/g)].map(([anchorTag]) => anchorTag);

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
  for (const url of [awakeningAmazonUrl, reawakeningAmazonUrl]) {
    assert.ok(
      anchorTags.some(
        (anchorTag) =>
          anchorTag.includes(`href="${url}"`) &&
          anchorTag.includes('target="_blank" rel="noreferrer"')
      ),
      `${url} has a safe external purchase link`
    );
  }

  assert.match(page, /Temporary book-cover artwork/);
  assert.match(page, /Temporary author portrait/);
});
