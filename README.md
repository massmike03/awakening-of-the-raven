# The Raven Series

The local source for the one-page website for Fred Ellis's Raven book series.

## Local development

No dependencies are required. Open `index.html` directly or run a local server:

```sh
python3 -m http.server 4173 --directory .
```

Then visit [http://localhost:4173](http://localhost:4173).

Run the automated checks with:

```sh
npm test
```

## Project records

- [Project status and decisions](docs/PROJECT.md)
- [Change log](docs/CHANGELOG.md)
- [Approved design](docs/superpowers/specs/2026-07-29-raven-series-site-design.md)
- [Implementation plan](docs/superpowers/plans/2026-07-29-raven-series-static-site.md)
- [Image-enhancement design](docs/superpowers/specs/2026-07-29-raven-series-image-enhancement-design.md)
- [Image-enhancement plan](docs/superpowers/plans/2026-07-29-raven-series-image-enhancements.md)

## Publishing policy

This project stays local until explicitly approved for publication. Do not add a
remote, push source material, publish the site, or change DNS settings without
the owner's explicit approval. Full book PDFs and other private source material
must never be committed or published.

GitHub Pages has not been configured or activated. The website contains only
optimized WebP derivatives of the approved covers, story illustrations, and
author portrait. Keep all raw source images outside Git, and preserve each
published image's descriptive alternative text and intrinsic `width` and
`height` attributes.
