# Raven Series Image Enhancement Design

## Purpose

Enhance the existing one-page Vintage Postcard website with approved imagery
while keeping the books as the primary focus. The full book PDFs remain private
and must never enter the repository, website, or any public host.

## Selected approach

Use an editorial postcard treatment built from a small, deliberate image set:

- Replace both temporary book-cover placeholders with front-cover crops derived
  from the approved full-wrap cover images.
- Add a compact three-image story-atmosphere strip using spoiler-light chapter
  illustrations that evoke first love, Dutch waterways, and local culture.
- Replace the temporary author portrait with Fred's real outdoor photograph.
- Expand Fred's biography with C & F Outdoors Adventures, its support for
  military veterans, disabled veterans, and their children, and its mix of
  hunting, fishing, travel, equipment reviews, and country life.
- Add a visible link to `https://www.youtube.com/@natureschild53`.

This approach is richer than using covers alone but more focused than a chapter
gallery. The book purchase paths remain the page's strongest calls to action.

## Image selection and treatment

### Book covers

Use the front-cover portions of:

- `PHOTO-2026-07-29-19-29-14 9.jpg` for *The Awakening of the Raven*.
- `PHOTO-2026-07-29-19-29-10.jpg` for *The Reawakening of the Raven*.

Create optimized derivatives containing only the front covers. Do not copy the
full-wrap originals into the repository.

### Story-atmosphere strip

Create text-free, optimized crops from three illustrations:

- `PHOTO-2026-07-29-19-29-11.jpg`: the couple at sunset by the water.
- `PHOTO-2026-07-29-19-29-13 2.jpg`: the couple on a Giethoorn canal.
- `PHOTO-2026-07-29-19-29-14 4.jpg`: the couple dancing in Dutch dress.

The crops must remove chapter numbers and chapter titles. They are supporting
illustrations, not a gallery or plot summary. Use concise accessible
descriptions without revealing plot events.

### Author portrait

Use `Screenshot 2026-07-29 at 9.35.35 PM.png` as the source for Fred's author
photograph. Preserve the outdoor setting and ATV because they support the
country-life story. Create an optimized web derivative and do not copy the
5 MB source screenshot into the repository.

## Page structure

The existing static architecture remains unchanged: one `index.html` page and
one stylesheet, with no JavaScript or dependencies.

1. Keep the existing header and hero.
2. Keep the introduction and follow it with a three-image postcard strip.
3. Keep the two-book grid, replacing each visual placeholder with an actual
   cover image.
4. Keep the two-column author section, replacing its placeholder and expanding
   its copy.
5. Add a secondary YouTube call to action inside the author section.
6. Keep the contact footer and email address unchanged.

On narrow screens, the image strip and author section stack cleanly. Book covers
remain readable without horizontal scrolling.

## Copy

The author section will describe Fred as an author and as the person behind
C & F Outdoors Adventures. The channel paragraph will state, in polished
third-person language, that it supports military veterans, disabled veterans,
and their children by offering free hunting experiences on the family's land,
alongside videos about real country life, hunting, fishing, travel, and
equipment reviews.

The YouTube link text will be explicit, such as “Visit C & F Outdoors Adventures
on YouTube,” and will open in a new tab with safe external-link attributes.

## Accessibility and performance

- Give book covers and Fred's portrait useful alternative text.
- Treat purely atmospheric imagery as decorative or provide short,
  non-spoiler descriptions according to its page role.
- Include intrinsic `width` and `height` attributes to reduce layout shift.
- Lazy-load images below the initial viewport.
- Store only optimized web derivatives in `assets/images/`.
- Keep the combined new image payload proportionate to a simple landing page.
- Preserve keyboard focus styles and existing semantic landmarks.

## Privacy and publishing guardrails

- Do not read from, copy, transform, commit, or publish any book PDF.
- Do not add full manuscripts, full-wrap source covers, raw chapter art, or the
  original author screenshot to the repository.
- Do not configure a remote, push, deploy, change GoDaddy DNS, or create a
  `CNAME` without separate explicit approval.
- Keep all work local.

## Verification

- Add tests first for the six derived image paths, image accessibility and
  loading attributes, the YouTube URL and safe external-link attributes, and
  the absence of PDF references.
- Run the complete Node test suite.
- Preview at desktop and mobile widths to check cropping, readability, image
  loading, single-column behavior, and horizontal overflow.
- Confirm Git remains local-only and no PDF or raw source asset is tracked.
