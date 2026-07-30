# Raven Series Image Enhancements Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the Raven Series homepage placeholders with optimized approved imagery, add a restrained story-atmosphere strip, and expand Fred Ellis's bio with C & F Outdoors Adventures and its YouTube channel.

**Architecture:** Preserve the existing zero-dependency static site: semantic HTML in `index.html`, presentation in `assets/styles.css`, and behavior checks in `tests/site.test.mjs`. Generate six purpose-made WebP derivatives from approved JPG/PNG sources; only those derivatives enter `assets/images/`, while PDFs, full-wrap covers, raw chapter art, and the original portrait remain outside the repository.

**Tech Stack:** HTML5, CSS, Node.js built-in test runner, FFmpeg image transforms, Git.

---

## File map

- Create `assets/images/awakening-cover.webp`: front-cover derivative for Book 1.
- Create `assets/images/reawakening-cover.webp`: front-cover derivative for Book 2.
- Create `assets/images/story-sunset.webp`: text-free illustrated sunset scene.
- Create `assets/images/story-canal.webp`: text-free Giethoorn canal scene.
- Create `assets/images/story-dance.webp`: text-free Dutch dance scene.
- Create `assets/images/fred-ellis-outdoors.webp`: optimized author portrait.
- Modify `tests/site.test.mjs`: assert all image paths and attributes, YouTube content and link safety, responsive image layouts, and PDF exclusion.
- Modify `index.html`: add the story strip, real covers, author photograph, outdoors mission, and YouTube call to action.
- Modify `assets/styles.css`: style real covers, postcard strip, portrait, YouTube button, and mobile stacking.
- Modify `docs/PROJECT.md`: record the approved assets and current local status.
- Modify `docs/CHANGELOG.md`: record the visual and biography enhancement.
- Modify `README.md`: replace stale placeholder guidance with current asset guidance.

### Task 1: Define the image and biography contract

**Files:**
- Modify: `tests/site.test.mjs`

- [ ] **Step 1: Write the failing image/content tests**

Add imports and constants:

```js
import { access } from 'node:fs/promises';

const imagePaths = [
  'assets/images/awakening-cover.webp',
  'assets/images/reawakening-cover.webp',
  'assets/images/story-sunset.webp',
  'assets/images/story-canal.webp',
  'assets/images/story-dance.webp',
  'assets/images/fred-ellis-outdoors.webp',
];
const youtubeUrl = 'https://www.youtube.com/@natureschild53';
```

Replace the placeholder assertions and add focused tests:

```js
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
  assert.match(page, /free hunting experiences/i);
  assert.match(page, /hunting, fishing, travel, and equipment reviews/i);
  assert.ok(youtubeAnchor, 'YouTube link is present');
  assert.match(youtubeAnchor, /target="_blank" rel="noreferrer"/);
});

test('does not reference private PDFs or raw source filenames', () => {
  assert.doesNotMatch(page, /\.pdf/i);
  assert.doesNotMatch(page, /PHOTO-2026|Screenshot 2026/i);
});
```

Update the existing visual test with:

```js
assert.match(styles, /\.story-postcards\s*\{[\s\S]*grid-template-columns:\s*repeat\(3, minmax\(0, 1fr\)\)/);
assert.match(styles, /@media\s*\(max-width:\s*700px\)\s*\{[\s\S]*\.story-postcards\s*\{[\s\S]*grid-template-columns:\s*1fr;/);
```

- [ ] **Step 2: Run the suite and verify RED**

Run:

```bash
npm test
```

Expected: FAIL because the six `<img>` elements and files, YouTube URL, new mission copy, and story-postcard CSS do not exist.

- [ ] **Step 3: Commit the failing contract**

```bash
git add tests/site.test.mjs
git commit -m "test: define Raven image and author content"
```

### Task 2: Generate the six approved image derivatives

**Files:**
- Create: `assets/images/awakening-cover.webp`
- Create: `assets/images/reawakening-cover.webp`
- Create: `assets/images/story-sunset.webp`
- Create: `assets/images/story-canal.webp`
- Create: `assets/images/story-dance.webp`
- Create: `assets/images/fred-ellis-outdoors.webp`

- [ ] **Step 1: Create the destination directory**

Run:

```bash
mkdir -p assets/images
```

- [ ] **Step 2: Crop the two front covers**

Run:

```bash
ffmpeg -y -i "/Users/mellis/Downloads/PHOTO-2026-07-29-19-29-14 9.jpg" -vf "crop=683:1024:853:0" -c:v libwebp -quality 84 assets/images/awakening-cover.webp
ffmpeg -y -i "/Users/mellis/Downloads/PHOTO-2026-07-29-19-29-10.jpg" -vf "crop=683:1024:853:0" -c:v libwebp -quality 84 assets/images/reawakening-cover.webp
```

- [ ] **Step 3: Create the three text-free story crops**

Run:

```bash
ffmpeg -y -i "/Users/mellis/Downloads/PHOTO-2026-07-29-19-29-11.jpg" -vf "crop=948:711:500:0,scale=960:720" -c:v libwebp -quality 80 assets/images/story-sunset.webp
ffmpeg -y -i "/Users/mellis/Downloads/PHOTO-2026-07-29-19-29-13 2.jpg" -vf "crop=1182:887:0:300,scale=960:720" -c:v libwebp -quality 80 assets/images/story-canal.webp
ffmpeg -y -i "/Users/mellis/Downloads/PHOTO-2026-07-29-19-29-14 4.jpg" -vf "crop=1023:767:0:260,scale=960:720" -c:v libwebp -quality 80 assets/images/story-dance.webp
```

- [ ] **Step 4: Optimize Fred's outdoor portrait**

Run:

```bash
ffmpeg -y -i "/Users/mellis/Desktop/Screenshot 2026-07-29 at 9.35.35 PM.png" -vf "scale=1400:726" -c:v libwebp -quality 82 assets/images/fred-ellis-outdoors.webp
```

- [ ] **Step 5: Verify dimensions, formats, and payload**

Run:

```bash
for image in assets/images/*.webp; do
  sips -g pixelWidth -g pixelHeight -g format "$image"
done
du -ch assets/images/*.webp
```

Expected: two `683x1024` covers, three `960x720` scenes, one `1400x726` portrait, all WebP, with a combined payload materially smaller than the source images.

### Task 3: Render the image-led editorial postcard page

**Files:**
- Modify: `index.html`
- Modify: `assets/styles.css`

- [ ] **Step 1: Replace both cover placeholders**

For each `.book-card`, replace `.cover-placeholder` with:

```html
<div class="book-cover-frame">
  <img
    class="book-cover"
    src="assets/images/awakening-cover.webp"
    width="683"
    height="1024"
    loading="lazy"
    alt="Cover of The Awakening of the Raven by Fred Ellis"
  >
</div>
```

Use `reawakening-cover.webp` and the exact Book 2 title in its alternative text.

- [ ] **Step 2: Add the three-image story strip after the introduction**

```html
<section class="story-postcards" aria-label="Scenes from the world of the Raven Series">
  <figure class="story-postcard story-postcard--left">
    <img
      src="assets/images/story-sunset.webp"
      width="960"
      height="720"
      loading="lazy"
      alt="Illustration of young Fred and Charlotte sitting together beside the water at sunset"
    >
  </figure>
  <figure class="story-postcard story-postcard--center">
    <img
      src="assets/images/story-canal.webp"
      width="960"
      height="720"
      loading="lazy"
      alt="Illustration of young Fred and Charlotte boating along a Dutch canal"
    >
  </figure>
  <figure class="story-postcard story-postcard--right">
    <img
      src="assets/images/story-dance.webp"
      width="960"
      height="720"
      loading="lazy"
      alt="Illustration of young Fred and Charlotte dancing in traditional Dutch dress"
    >
  </figure>
</section>
```

- [ ] **Step 3: Replace the author placeholder and expand the biography**

Use:

```html
<div class="author-photo">
  <img
    src="assets/images/fred-ellis-outdoors.webp"
    width="1400"
    height="726"
    loading="lazy"
    alt="Fred Ellis seated on an ATV outside a wooden cabin"
  >
</div>
<div class="author-copy">
  <p class="eyebrow">About the author</p>
  <h2 id="author-title">Fred Ellis</h2>
  <p>
    Fred Ellis writes character-driven stories about the places we remember and the
    people who shape us. The Raven Series is his heartfelt exploration of a love that
    lingers across years and oceans.
  </p>
  <p>
    Away from the page, Fred runs C &amp; F Outdoors Adventures. The channel supports
    military veterans, disabled veterans, and their children by offering free hunting
    experiences on the family's land, alongside videos about real country life,
    hunting, fishing, travel, and equipment reviews.
  </p>
  <a
    class="button button--youtube"
    href="https://www.youtube.com/@natureschild53"
    target="_blank" rel="noreferrer"
  >Visit C &amp; F Outdoors Adventures on YouTube</a>
</div>
```

- [ ] **Step 4: Add postcard, cover, portrait, and mobile styles**

Add focused styles:

```css
.story-postcards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(0.8rem, 2vw, 1.4rem);
  width: min(1120px, calc(100% - 2rem));
  margin: -1.5rem auto 4.5rem;
  padding: 0 clamp(0.25rem, 2vw, 1.25rem);
}

.story-postcard {
  margin: 0;
  padding: 0.55rem 0.55rem 1.35rem;
  background: var(--white);
  border: 1px solid rgba(166, 75, 52, 0.2);
  box-shadow: 0 16px 32px rgba(72, 42, 31, 0.14);
}

.story-postcard img,
.author-photo img {
  display: block;
  width: 100%;
  height: auto;
}

.story-postcard--left { transform: rotate(-1.2deg); }
.story-postcard--center { transform: translateY(-0.5rem); }
.story-postcard--right { transform: rotate(1.2deg); }

.book-cover-frame {
  display: grid;
  min-height: 24rem;
  padding: 0.75rem;
  background: linear-gradient(145deg, #1f3136, #7b3427);
  place-items: center;
}

.book-cover {
  display: block;
  width: 100%;
  height: auto;
  max-height: 32rem;
  object-fit: contain;
  box-shadow: 0 12px 24px rgba(24, 19, 21, 0.3);
}

.author-photo {
  overflow: hidden;
  border-radius: 8px;
  box-shadow: 0 18px 34px rgba(72, 42, 31, 0.14);
}

.author-photo img {
  aspect-ratio: 16 / 9;
  object-fit: cover;
}

.author-copy p:not(.eyebrow) {
  color: var(--muted-ink);
}

.button--youtube {
  margin-top: 0.35rem;
  background: var(--canal-ink);
  border-color: var(--canal-ink);
}
```

Remove `.cover-placeholder`, `.author-portrait`, and placeholder-label styles. In
the existing `@media (max-width: 700px)` block, add:

```css
.story-postcards {
  grid-template-columns: 1fr;
  margin-top: 0;
}

.story-postcard--left,
.story-postcard--center,
.story-postcard--right {
  transform: none;
}

.book-cover-frame {
  min-height: 0;
}
```

- [ ] **Step 5: Run tests and verify GREEN**

Run:

```bash
npm test
```

Expected: all tests pass.

- [ ] **Step 6: Commit the page and derived assets**

```bash
git add index.html assets/styles.css assets/images
git commit -m "feat: enrich Raven homepage with approved imagery"
```

### Task 4: Update the local project record

**Files:**
- Modify: `docs/PROJECT.md`
- Modify: `docs/CHANGELOG.md`
- Modify: `README.md`

- [ ] **Step 1: Record the new approved state**

Update the documents to state:

- Two approved covers, three selected story illustrations, and Fred's author
  portrait are implemented as optimized derivatives.
- C & F Outdoors Adventures and the YouTube URL are present.
- Full PDFs, raw chapter art, full-wrap sources, and the original screenshot
  remain outside Git.
- The project is still local-only, with no remote, deployment, DNS change, or
  `CNAME`.

- [ ] **Step 2: Remove stale placeholder guidance**

Replace README instructions about future placeholder replacement with guidance
to keep source assets private and publish only optimized derivatives with
descriptive alt text and intrinsic dimensions.

- [ ] **Step 3: Run documentation and privacy checks**

Run:

```bash
rg -n "temporary author portrait|Temporary book-cover|placeholder" README.md docs/PROJECT.md index.html
git ls-files | rg -i '\.(pdf|png|jpe?g)$|PHOTO-2026|Screenshot 2026'
git remote -v
git diff --check
```

Expected: no stale placeholder copy, no tracked PDFs/raw JPG/PNG/source
filenames, no Git remote, and no whitespace errors.

- [ ] **Step 4: Commit the documentation**

```bash
git add README.md docs/PROJECT.md docs/CHANGELOG.md
git commit -m "docs: record Raven site image update"
```

### Task 5: Perform final automated and visual verification

**Files:**
- Verify: `index.html`
- Verify: `assets/styles.css`
- Verify: `assets/images/*.webp`
- Verify: `tests/site.test.mjs`

- [ ] **Step 1: Run the complete test suite**

Run:

```bash
npm test
```

Expected: all tests pass with zero failures.

- [ ] **Step 2: Start a local preview**

Run:

```bash
python3 -m http.server 4173 --directory /Users/mellis/Code/awakening-of-the-raven
```

- [ ] **Step 3: Inspect desktop and mobile layouts**

At `1440x900`, verify:

- no horizontal overflow;
- three story postcards appear in one row;
- covers are fully visible and purchase links remain prominent;
- Fred's portrait and biography form a balanced two-column section.

At `390x844`, verify:

- no horizontal overflow;
- story postcards, books, and author content stack in one column;
- all text and buttons remain readable;
- images do not distort;
- Amazon and YouTube links retain safe external attributes.

- [ ] **Step 4: Confirm repository privacy and locality**

Run:

```bash
git ls-files
git remote -v
git status --short --branch
```

Expected: only six `.webp` derivatives are tracked as site imagery, no PDF/raw
source asset is tracked, no remote exists, and the worktree is clean.
