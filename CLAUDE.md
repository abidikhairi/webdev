# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Teaching materials for university intro-to-web-development sessions (audience: complete beginners). The content is Marp slide decks, practice pages in `tp01`–`tp05`, and a sample resume. There is no application code, package.json, or test suite.

- `presentation/introduction/` — the Marp deck (see its `README.md` for the 8-section outline).
  - `slides.md` — the source; edit this. Slides are separated by `---`.
  - `theme.css` — custom "doodle" Marp theme (`@theme doodle`) with fonts embedded as base64 so the deck works offline.
  - `assets/fonts.css` — generated `@font-face` block that is embedded in `theme.css`; don't hand-edit the base64.
  - `assets/icons/` — OpenMoji SVGs, referenced from slides.
  - `slides.pdf`, `slides.html` — generated outputs; regenerate after editing `slides.md`/`theme.css`.
  - `examples/resume.example.html` — reference solution for the "Your turn" section (section 7).
- `presentation/tables-and-forms/` — session 2 deck (tables, forms, 2 exercises). Same layout; `theme.css` and `assets/` are copies of the introduction deck's plus extra `.demo` styles for live form controls.
- `presentation/css/` — session 3 deck (CSS basics → layout → frameworks). `theme.css` and `assets/` copied from tables-and-forms, plus `.demo.plain` and `.sw` helpers.
- `presentation/javascript/` — session 4 deck (JS basics → functions/events → DOM → task-list project). `theme.css` and `assets/` copied from the CSS deck, plus a `.console` helper. `examples/counter.example.html` is a one-file interactive page.
- `tp01`–`tp04` — in-class practice solutions (HTML resume/invoice/register, CSS resume, selectors).
- `tp05/` — the JavaScript sample project: `index.html`, `style.css`, `script.js` (study checklist with filters and `localStorage`).
- `tp06/` — a second JavaScript project: a snow effect on an HTML page (`index.html`, `style.css`, `script.js`) with a toggle, an intensity slider and `prefers-reduced-motion` support.
- `resume/resume.html` — a standalone resume page.

Each deck has its own `README.md` with its section outline. Theme changes are not shared: edit the copy in the deck you are working on.

## Commands

Requires Node.js and Marp CLI (`npm i -g @marp-team/marp-cli`). Run from a deck's folder (e.g. `presentation/introduction/`). Add `--no-stdin` when running marp in the background or from a script, otherwise it hangs waiting on stdin:

```bash
# PDF
marp slides.md --theme theme.css --html --allow-local-files -o slides.pdf
# Standalone HTML (keep assets/ next to it)
marp slides.md --theme theme.css --html --allow-local-files -o slides.html
# Live preview
marp slides.md --theme theme.css --html --allow-local-files --preview
# PNG per slide (for visual review)
marp slides.md --theme theme.css --html --allow-local-files --images png
```

`--html` and `--allow-local-files` are required: slides use raw HTML (`<div class="row">`, `<img>`) and local icon files.

## Conventions

- Per-slide styling uses Marp directives, e.g. `<!-- _class: title -->`, `<!-- _class: section s2 -->`, `<!-- _class: dense -->`; the classes are defined in `theme.css`. Front matter sets `theme: doodle`, `paginate`, `html: true`, and the footer.
- Icons: `![w:120](assets/icons/robot.svg)` or inline `<img src="assets/icons/...">`.
- `theme.css` is large mostly because of embedded base64 fonts (Bangers, Caveat, Comic Neue, Fira Code) — avoid reading it whole; grep for the class you need.
- Keep each deck beginner-friendly and to its scope: the introduction exercise restricts students to HTML tags; the JavaScript deck uses plain JS (`const`/`let`, `===`, `addEventListener`, `textContent`) with no libraries or build step.
