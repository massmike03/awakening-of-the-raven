import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import test from 'node:test';

const page = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const styles = await readFile(new URL('../assets/styles.css', import.meta.url), 'utf8');
const awakeningAmazonUrl = 'https://www.amazon.com/gp/product/B0DMQ8HX48';
const reawakeningAmazonUrl = 'https://www.amazon.com/dp/B0H9ZGJHDZ';
const youtubeUrl = 'https://www.youtube.com/@natureschild53';
const imagePaths = [
  'assets/images/awakening-cover.webp',
  'assets/images/reawakening-cover.webp',
  'assets/images/story-sunset.webp',
  'assets/images/story-canal.webp',
  'assets/images/story-charlotte.webp',
  'assets/images/fred-ellis-outdoors.webp',
];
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

test('uses safe external purchase links', () => {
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
});

test('defines the approved postcard palette and responsive book layout', () => {
  assert.match(styles, /--cream:\s*#fff8ee/);
  assert.match(styles, /--blush:\s*#e8b7a7/);
  assert.match(styles, /--terracotta:\s*#a64b34/);
  assert.match(styles, /\.hero\s*\{[\s\S]*min-height:\s*clamp\(24rem, 54vh, 34rem\);/);
  assert.match(styles, /\.hero\s*\{[\s\S]*padding:\s*clamp\(2rem, 5vw, 4rem\);/);
  assert.match(styles, /\.hero h1\s*\{[\s\S]*font-size:\s*clamp\(3rem, 8vw, 6\.2rem\);/);
  assert.doesNotMatch(styles, /\.hero::after\s*\{/);
  assert.match(styles, /\.book-grid\s*\{[\s\S]*grid-template-columns:\s*repeat\(2, minmax\(0, 1fr\)\)/);
  assert.match(styles, /@media\s*\(max-width:\s*700px\)/);
  assert.match(styles, /@media\s*\(max-width:\s*700px\)\s*\{[\s\S]*\.hero\s*\{[\s\S]*min-height:\s*26rem;/);
  assert.match(styles, /\.story-postcards\s*\{[\s\S]*grid-template-columns:\s*repeat\(3, minmax\(0, 1fr\)\)/);
  assert.match(styles, /@media\s*\(max-width:\s*700px\)\s*\{[\s\S]*\.story-postcards\s*\{[\s\S]*grid-template-columns:\s*1fr;/);
  assert.match(styles, /\.button--secondary:hover,\s*\.button--secondary:focus\s*\{[\s\S]*color:\s*var\(--white\);/);
  assert.match(styles, /\.skip-link:focus/);
});

test('uses six optimized local images with accessible dimensions and lazy loading', async () => {
  const imageTags = [...page.matchAll(/<img\b[^>]*>/g)].map(([tag]) => tag);

  assert.equal(imageTags.length, imagePaths.length);

  for (const imagePath of imagePaths) {
    const imageTag = imageTags.find((tag) => tag.includes(`src="${imagePath}"`));
    assert.ok(imageTag, `${imagePath} is rendered`);
    assert.match(imageTag, /\balt="[^"]*"/);
    assert.match(imageTag, /\bwidth="\d+"/);
    assert.match(imageTag, /\bheight="\d+"/);
    assert.match(imageTag, /\bloading="lazy"/);
    await access(new URL(`../${imagePath}`, import.meta.url));
  }
});

test('introduces the outdoors mission and links safely to YouTube', () => {
  const youtubeAnchor = anchorTags.find((tag) => tag.includes(`href="${youtubeUrl}"`));

  assert.match(page, /military veterans/i);
  assert.match(page, /disabled veterans/i);
  assert.match(page, /free hunting\s+experiences/i);
  assert.match(page, /hunting, fishing, travel, and equipment reviews/i);
  assert.ok(youtubeAnchor, 'YouTube link is present');
  assert.match(youtubeAnchor, /target="_blank" rel="noreferrer"/);
});

test('does not reference private PDFs or raw source filenames', () => {
  assert.doesNotMatch(page, /\.pdf/i);
  assert.doesNotMatch(page, /PHOTO-2026|Screenshot 2026/i);
});
