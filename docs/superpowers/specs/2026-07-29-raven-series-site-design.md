# Raven Series Website Design

## Purpose

Create the first official web presence for Fred Ellis's *The Raven Series*. The site helps new readers discover the author and the two available novels, then takes them directly to their Amazon listings. The first release is intentionally a single, fast, static page with no mailing-list provider, contact form, or account system.

## Audience and tone

The site serves readers looking for a funny, nostalgic, coming-of-age romance set in 1970s Holland. Its voice is inviting and literary, with the warmth and playfulness of a vintage postcard rather than a generic retail page.

## Visual direction

Use the approved **Vintage Postcard** direction:

- Palette: blush, terracotta, cream, and dark brown text.
- Typography: expressive literary serif headings with a practical sans-serif for labels and navigation.
- Imagery: the final book covers and author photograph will replace explicitly labeled temporary placeholders.
- Layout: generous whitespace, paper-like surfaces, responsive two-book presentation, and clean purchase calls to action.

## First-release page

The one-page site will contain these ordered sections:

1. **Hero** - Series name, a concise first-love-in-Holland hook, and an in-page link to the books.
2. **Books** - Two responsive book cards, each with temporary cover art, title, series number, synopsis, and Amazon purchase button.
   - Book 1: *The Awakening of the Raven* - https://www.amazon.com/gp/product/B0DMQ8HX48
   - Book 2: *The (Re)Awakening of the Raven: Charlotte's Version* - https://www.amazon.com/dp/B0H9ZGJHDZ
3. **About the author** - An editable short bio for Fred Ellis and a temporary portrait area.
4. **Contact/footer** - C & F Outdoors Adventures and a public email link to fredellis52@gmail.com.

## Technical architecture

Build a static site using plain HTML, CSS, and only lightweight JavaScript when it adds a clear experience improvement. The site must remain fully useful when JavaScript is unavailable: navigation links and Amazon links work as ordinary anchors.

The source stays in a local Git repository until the owner authorizes a remote. A future GitHub Pages deployment will publish from a public repository; GoDaddy remains the domain and DNS provider for `awakeningoftheraven.com`. At launch, configure both the apex domain and `www` variant, enable HTTPS, and preserve a clear rollback path to the hosting default URL.

## Accessibility and quality

- Use semantic headings, descriptive link labels, useful alt text, visible focus styles, and accessible color contrast.
- Make the layout readable on phones, tablets, and desktop displays.
- Keep images optimized and declare their dimensions to minimize layout shift.
- Verify locally with an automated link/content check and a responsive browser review before any publishing decision.

## Project management

Maintain the following local files:

- `README.md` - project overview, local preview instructions, and explicit publish status.
- `docs/PROJECT.md` - current decisions, content/asset inventory, and next actions.
- `docs/CHANGELOG.md` - dated record of notable changes.
- `docs/superpowers/specs/` - approved designs.
- `docs/superpowers/plans/` - implementation plans.

## Explicitly deferred

- Domain DNS changes, GitHub repository creation, remote pushes, and GitHub Pages activation.
- A newsletter, analytics, contact form, CMS, ecommerce, and social integrations.
- Final covers, author photography, full-book excerpts, and expanded author biography until the assets/content are supplied.

