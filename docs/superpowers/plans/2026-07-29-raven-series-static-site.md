# Raven Series Static Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and locally verify a responsive, one-page Vintage Postcard website for Fred Ellis's Raven Series, ready for a later GitHub Pages deployment.

**Architecture:** Keep the deliverable deliberately static: one semantic `index.html`, one stylesheet, and no runtime dependency. Node's built-in test runner will inspect the generated source for the content, links, and responsive/accessibility foundations that matter to the release. The repository stays local; deployment configuration, DNS changes, and remote creation are explicitly outside this plan.

**Tech Stack:** HTML5, CSS3, Node.js built-in test runner, Git.

---

## File structure

| File | Responsibility |
| --- | --- |
| `.gitignore` | Keeps operating-system, dependency, and local preview artifacts out of Git. |
| `package.json` | Provides a zero-dependency `npm test` command. |
| `README.md` | Explains local preview, testing, content replacement, and the no-publish status. |
| `docs/PROJECT.md` | Maintains decisions, supplied assets, missing assets, and next actions. |
| `docs/CHANGELOG.md` | Records the initial site bootstrap. |
| `index.html` | Provides the complete semantic one-page site and editable temporary asset slots. |
| `assets/styles.css` | Implements the approved Vintage Postcard visual system and responsive layout. |
| `tests/site.test.mjs` | Verifies page structure, purchase/contact links, accessibility basics, and responsive styles. |

### Task 1: Establish local project management and test tooling

**Files:**

- Create: `.gitignore`
- Create: `package.json`
- Create: `README.md`
- Create: `docs/PROJECT.md`
- Create: `docs/CHANGELOG.md`

- [ ] **Step 1: Create the minimal Node test command**

Create `package.json`:

```json
{
  "name": "awakening-of-the-raven",
  "private": true,
  "version": "0.1.0",
  "description": "Local static website for Fred Ellis's The Raven Series.",
  "scripts": {
    "test": "node --test"
  }
}
```

- [ ] **Step 2: Add the local-project guardrails**

Create `.gitignore`:

```gitignore
.DS_Store
node_modules/
.superpowers/
```

Create `README.md`:

```markdown
# The Raven Series website

Local, static website for Fred Ellis's *The Raven Series*.

## Status

This project is local only. No GitHub remote, GitHub Pages site, DNS record, or GoDaddy setting has been created or changed.

## Verify

Run `npm test` from the project root.

## Preview locally

Run `python3 -m http.server 4173 --directory .`, then open `http://localhost:4173`.

## Replace temporary assets

Replace the two book-cover placeholders and author-portrait placeholder in `index.html` with supplied files under `assets/images/`. Preserve descriptive `alt` text and image `width` and `height` attributes.
```

Create `docs/PROJECT.md`:

```markdown
# Project status

## Approved decisions

- One-page static site for `awakeningoftheraven.com`.
- Vintage Postcard visual direction: blush, terracotta, cream, and dark brown.
- Primary goals: sell the books and introduce Fred Ellis/the series.
- Future hosting: GitHub Pages; GoDaddy remains the domain/DNS provider.
- Public contact: C & F Outdoors Adventures, `fredellis52@gmail.com`.

## Current assets

- Amazon listing captures for both books.
- Approved temporary placeholders for the book covers and author portrait.

## Awaiting assets/content

- Final cover images for both books.
- Author photograph.
- Approved Fred Ellis biography and any excerpt/press material.

## Next actions

1. Build and review the local static page.
2. Replace temporary assets when the final files arrive.
3. Authorize a separate GitHub Pages and GoDaddy DNS deployment plan when ready.
```

Create `docs/CHANGELOG.md`:

```markdown
# Changelog

## 2026-07-29

- Created the local project and approved the one-page Raven Series site design.
```

- [ ] **Step 3: Run the empty test command to establish the baseline**

Run: `npm test`

Expected: PASS with zero tests; this confirms the zero-dependency Node test runner works before page tests are added.

- [ ] **Step 4: Commit the project-management baseline locally**

Run:

```bash
git add .gitignore package.json README.md docs/PROJECT.md docs/CHANGELOG.md
git commit -m "chore: establish Raven Series project"
```

Expected: one local commit. Do not add a remote or push.

### Task 2: Create and satisfy page-content tests

**Files:**

- Create: `tests/site.test.mjs`
- Create: `index.html`

- [ ] **Step 1: Write the failing content and accessibility test**

Create `tests/site.test.mjs`:

```js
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
```

- [ ] **Step 2: Run the test to verify that it fails**

Run: `npm test`

Expected: FAIL with `ENOENT` for `index.html`.

- [ ] **Step 3: Implement the semantic one-page content**

Create `index.html`:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="Discover The Raven Series, nostalgic coming-of-age romances by Fred Ellis set in 1970s Holland.">
    <title>The Raven Series | Fred Ellis</title>
    <link rel="stylesheet" href="assets/styles.css">
  </head>
  <body>
    <a class="skip-link" href="#content">Skip to content</a>
    <header class="hero" id="top">
      <nav aria-label="Primary navigation">
        <a class="wordmark" href="#top">Fred Ellis</a>
        <a href="#books">The books</a>
        <a href="#about">About Fred</a>
      </nav>
      <div class="hero__content">
        <p class="eyebrow">A nostalgic coming-of-age romance</p>
        <h1>The Raven Series</h1>
        <p class="hero__lede">One American boy. One Dutch girl. A summer of first love, laughter, and the sort of mischief that stays with you forever.</p>
        <a class="button button--dark" href="#books">Explore the books</a>
      </div>
    </header>

    <main id="content">
      <section class="intro" aria-labelledby="series-heading">
        <p class="eyebrow">Two sides of one unforgettable story</p>
        <h2 id="series-heading">A summer in Holland changes everything.</h2>
        <p>Follow Fred and Charlotte through canals, museums, family secrets, and a playful war of wills that becomes something far more tender.</p>
      </section>

      <section class="books" id="books" aria-labelledby="books-heading">
        <div class="section-heading">
          <p class="eyebrow">The Raven Series</p>
          <h2 id="books-heading">Begin the story</h2>
        </div>
        <div class="book-grid">
          <article class="book-card">
            <div class="cover-placeholder" role="img" aria-label="Temporary book-cover artwork for The Awakening of the Raven">Temporary book-cover artwork</div>
            <div class="book-card__content">
              <p class="eyebrow">Book one</p>
              <h3>The Awakening of the Raven</h3>
              <p>A shy American exchange student, a glamorous Dutch girl, and a summer abroad that turns culture shock into a memorable first love.</p>
              <a class="button button--light" href="https://www.amazon.com/gp/product/B0DMQ8HX48" target="_blank" rel="noreferrer">Buy on Amazon <span aria-hidden="true">↗</span></a>
            </div>
          </article>
          <article class="book-card">
            <div class="cover-placeholder cover-placeholder--second" role="img" aria-label="Temporary book-cover artwork for The (Re)Awakening of the Raven: Charlotte's Version">Temporary book-cover artwork</div>
            <div class="book-card__content">
              <p class="eyebrow">Book two</p>
              <h3>The (Re)Awakening of the Raven: Charlotte's Version</h3>
              <p>Charlotte tells her side: sharp, funny, deeply felt, and full of the memories that show what was really happening between them.</p>
              <a class="button button--light" href="https://www.amazon.com/dp/B0H9ZGJHDZ" target="_blank" rel="noreferrer">Buy on Amazon <span aria-hidden="true">↗</span></a>
            </div>
          </article>
        </div>
      </section>

      <section class="author" id="about" aria-labelledby="author-heading">
        <div class="portrait-placeholder" role="img" aria-label="Temporary author portrait">Temporary author portrait</div>
        <div>
          <p class="eyebrow">About the author</p>
          <h2 id="author-heading">Fred Ellis</h2>
          <p>Fred Ellis writes big-hearted stories about memory, humor, and the surprising moments that shape a life. The Raven Series returns to a formative year in the Netherlands, where one unexpected friendship becomes a story worth telling from both sides.</p>
        </div>
      </section>
    </main>

    <footer>
      <p><strong>C &amp; F Outdoors Adventures</strong></p>
      <p><a href="mailto:fredellis52%40gmail.com">Contact Fred Ellis</a></p>
      <p>© <span>2026</span> Fred Ellis. All rights reserved.</p>
    </footer>
  </body>
</html>
```

- [ ] **Step 4: Run the content test to verify it passes**

Run: `npm test`

Expected: PASS with two tests.

- [ ] **Step 5: Commit the page content locally**

Run:

```bash
git add index.html tests/site.test.mjs
git commit -m "feat: add Raven Series one-page content"
```

Expected: one local commit. Do not add a remote or push.

### Task 3: Add the Vintage Postcard visual system and responsive verification

**Files:**

- Modify: `tests/site.test.mjs`
- Create: `assets/styles.css`

- [ ] **Step 1: Add a failing responsive-style test**

Append to `tests/site.test.mjs`:

```js
const styles = await readFile(new URL('../assets/styles.css', import.meta.url), 'utf8');

test('defines the approved postcard palette and responsive book layout', () => {
  assert.match(styles, /--cream:\s*#fff8ee/);
  assert.match(styles, /--blush:\s*#e8b7a7/);
  assert.match(styles, /--terracotta:\s*#a64b34/);
  assert.match(styles, /\.book-grid\s*\{[\s\S]*grid-template-columns:\s*repeat\(2, minmax\(0, 1fr\)\)/);
  assert.match(styles, /@media\s*\(max-width:\s*700px\)/);
  assert.match(styles, /\.skip-link:focus/);
});
```

- [ ] **Step 2: Run the test to verify that it fails**

Run: `npm test`

Expected: FAIL with `ENOENT` for `assets/styles.css`.

- [ ] **Step 3: Implement the responsive Vintage Postcard stylesheet**

Create `assets/styles.css`:

```css
:root {
  --cream: #fff8ee;
  --blush: #e8b7a7;
  --terracotta: #a64b34;
  --ink: #3f2921;
  --paper: #f4e6d1;
  --serif: Georgia, "Times New Roman", serif;
  --sans: Arial, Helvetica, sans-serif;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; background: var(--cream); color: var(--ink); font-family: var(--serif); font-size: 18px; line-height: 1.6; }
a { color: inherit; }
a:focus-visible { outline: 3px solid var(--terracotta); outline-offset: 4px; }
.skip-link { left: 1rem; position: fixed; top: -4rem; z-index: 10; background: var(--ink); color: var(--cream); padding: .65rem 1rem; }
.skip-link:focus { top: 1rem; }
.hero { background: var(--blush); min-height: 72vh; padding: 1.2rem clamp(1.25rem, 6vw, 6rem) 5rem; }
nav { align-items: center; display: flex; flex-wrap: wrap; gap: 1rem 1.5rem; justify-content: flex-end; font-family: var(--sans); font-size: .78rem; letter-spacing: .08em; text-transform: uppercase; }
.wordmark { margin-right: auto; font-family: var(--serif); font-size: 1.1rem; font-weight: bold; letter-spacing: 0; text-transform: none; }
.hero__content { max-width: 47rem; padding-top: clamp(5rem, 16vh, 10rem); }
.eyebrow { font-family: var(--sans); font-size: .72rem; font-weight: bold; letter-spacing: .12em; text-transform: uppercase; }
h1, h2, h3 { line-height: 1.05; margin: .35rem 0 1rem; }
h1 { font-size: clamp(3.5rem, 10vw, 7.5rem); }
h2 { font-size: clamp(2.3rem, 6vw, 4.5rem); }
h3 { font-size: clamp(1.65rem, 3vw, 2.45rem); }
.hero__lede { font-size: clamp(1.15rem, 2vw, 1.45rem); max-width: 36rem; }
.button { display: inline-block; font-family: var(--sans); font-size: .76rem; font-weight: bold; letter-spacing: .08em; margin-top: 1rem; padding: .85rem 1.1rem; text-decoration: none; text-transform: uppercase; }
.button--dark { background: var(--ink); color: var(--cream); }
.button--light { border: 1px solid var(--ink); }
.button:hover { background: var(--terracotta); border-color: var(--terracotta); color: white; }
main > section { padding: clamp(4rem, 9vw, 8rem) clamp(1.25rem, 6vw, 6rem); }
.intro { margin: auto; max-width: 52rem; text-align: center; }
.books { background: var(--paper); }
.section-heading { margin-bottom: 2.5rem; text-align: center; }
.book-grid { display: grid; gap: clamp(1.5rem, 4vw, 3rem); grid-template-columns: repeat(2, minmax(0, 1fr)); margin: auto; max-width: 74rem; }
.book-card { background: var(--cream); box-shadow: 8px 8px 0 rgba(63, 41, 33, .12); }
.cover-placeholder, .portrait-placeholder { align-items: center; background: var(--terracotta); color: var(--cream); display: flex; font-family: var(--sans); font-size: .75rem; justify-content: center; letter-spacing: .08em; min-height: 25rem; padding: 2rem; text-align: center; text-transform: uppercase; }
.cover-placeholder--second { background: var(--ink); }
.book-card__content { padding: 1.75rem; }
.author { align-items: center; display: grid; gap: clamp(2rem, 6vw, 6rem); grid-template-columns: minmax(15rem, .8fr) minmax(0, 1fr); margin: auto; max-width: 74rem; }
.portrait-placeholder { background: var(--blush); color: var(--ink); min-height: 20rem; }
footer { background: var(--ink); color: var(--cream); padding: 3rem 1.25rem; text-align: center; }
footer p { margin: .45rem auto; }

@media (max-width: 700px) {
  body { font-size: 17px; }
  .hero { min-height: 0; }
  .book-grid, .author { grid-template-columns: 1fr; }
  .cover-placeholder { min-height: 18rem; }
  nav { justify-content: flex-start; }
  .wordmark { flex-basis: 100%; }
}
```

- [ ] **Step 4: Run the complete test suite**

Run: `npm test`

Expected: PASS with three tests and zero failures.

- [ ] **Step 5: Review the local page at desktop and mobile widths**

Run: `python3 -m http.server 4173 --directory .`

Open: `http://localhost:4173`

Review at approximately 1440px and 390px wide. Expected: the hero reads clearly, the two desktop book cards become a single mobile column, every button is visible, and the footer contact link is usable. Stop the local server after review.

- [ ] **Step 6: Commit the visual system locally**

Run:

```bash
git add assets/styles.css tests/site.test.mjs
git commit -m "feat: style Raven Series postcard homepage"
```

Expected: one local commit. Do not add a remote or push.

### Task 4: Final local verification and handoff

**Files:**

- Modify: `docs/CHANGELOG.md`

- [ ] **Step 1: Record the completed local bootstrap**

Add this entry beneath the `2026-07-29` heading in `docs/CHANGELOG.md`:

```markdown
- Built and locally verified the responsive one-page Vintage Postcard homepage with temporary art placeholders and Amazon purchase links.
```

- [ ] **Step 2: Run the source verification suite**

Run: `npm test`

Expected: PASS with three tests and zero failures.

- [ ] **Step 3: Inspect local Git state before committing**

Run: `git status --short`

Expected: only `docs/CHANGELOG.md` is modified.

- [ ] **Step 4: Commit the final handoff note locally**

Run:

```bash
git add docs/CHANGELOG.md
git commit -m "docs: record local site bootstrap"
```

Expected: one local commit. Confirm no Git remote exists with `git remote -v` before reporting completion.

- [ ] **Step 5: Report the deliberate deployment boundary**

State in the handoff that the site is implemented and verified locally, while GitHub repository creation, GitHub Pages activation, GoDaddy DNS records, HTTPS enablement, and any public release still require a separate explicit authorization.

