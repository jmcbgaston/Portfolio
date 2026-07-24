# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

This is José Gaston's personal portfolio site: a static HTML/CSS/JS page based on the "Read Only" template by HTML5 UP. There is no build system, no package.json, and no test suite — it's a handful of static files deployed as-is via GitHub Pages.

Live site: https://jmcbgaston.github.io/Portfolio/

## Development workflow

There is no build step. To preview changes, open `index.html` directly in a browser or serve the directory statically, e.g.:

```
python3 -m http.server 8000
```

There are no linters or tests configured for this repo.

## Architecture

- `index.html` — the entire site. All content (About, Tech Stack + Skills, Projects, Contact) lives in one page, split into `<section>` blocks (`#one` through `#four`) that are navigated via anchor links (`#one`, `#two`, ...) and smooth-scrolled into view by `assets/js/main.js` (using jQuery Scrolly/Scrollex). A large HTML comment near the bottom of the file preserves unused template sections (`#five`, a contact form, a footer) from the original HTML5 UP template — kept as reference/scaffolding for future use, not live markup.
- `assets/css/main.css` — the compiled stylesheet actually loaded by `index.html`. It is checked in directly; there is no build step wiring `assets/sass` to it.
- `assets/sass/` — the Sass source (`main.scss` plus `libs/_vars.scss`, `_mixins.scss`, `_functions.scss`, `_breakpoints.scss`, `_html-grid.scss`, `_vendor.scss`) from the original template. If you edit styles, edit both the relevant `.scss` partial and hand-compile/mirror the change into `assets/css/main.css`, since nothing does this automatically.
- `assets/js/main.js` — page behavior: preload animation, nav link scroll-activation/locking, and an `object-fit` polyfill for the header image. Depends on the vendored libraries loaded before it in `index.html`: `jquery.min.js`, `jquery.scrollex.min.js`, `jquery.scrolly.min.js`, `browser.min.js`, `breakpoints.min.js`, `util.js`.
- `images/` — photos and project screenshots referenced from `index.html` (avatar, banner, project thumbnails like `allrecipes.png`, `mama.png`, `fireball.png`).
- `Jose_Gaston_Software_Engineer_Resume.pdf` — linked directly from the About section.

## Content notes

- Contact info (email, phone) and social links (LinkedIn, GitHub, AngelList) are hardcoded directly in `index.html`.
- Project entries in section `#three` are static `<article>` blocks; adding a project means duplicating an `<article>` and its linked image in `images/`.
