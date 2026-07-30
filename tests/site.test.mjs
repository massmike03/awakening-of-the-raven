import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const page = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const styles = await readFile(new URL('../assets/styles.css', import.meta.url), 'utf8');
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
  assert.doesNotMatch(page, /©\s*<span[^>]*>&copy;<\/span>/);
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

test('defines the approved postcard palette and responsive book layout', () => {
  assert.match(styles, /--cream:\s*#fff8ee/);
  assert.match(styles, /--blush:\s*#e8b7a7/);
  assert.match(styles, /--terracotta:\s*#a64b34/);
  assert.match(styles, /\.hero\s*\{[\s\S]*min-height:\s*clamp\(24rem, 54vh, 34rem\);/);
  assert.match(styles, /\.hero\s*\{[\s\S]*padding:\s*clamp\(2rem, 5vw, 4rem\);/);
  assert.match(styles, /\.hero h1\s*\{[\s\S]*font-size:\s*clamp\(3rem, 8vw, 6\.2rem\);/);
  assert.match(styles, /\.hero::after\s*\{[\s\S]*height:\s*6\.5rem;/);
  assert.match(styles, /\.book-grid\s*\{[\s\S]*grid-template-columns:\s*repeat\(2, minmax\(0, 1fr\)\)/);
  assert.match(styles, /@media\s*\(max-width:\s*700px\)/);
  assert.match(styles, /@media\s*\(max-width:\s*700px\)\s*\{[\s\S]*\.hero\s*\{[\s\S]*min-height:\s*26rem;/);
  assert.match(styles, /\.skip-link:focus/);
});
