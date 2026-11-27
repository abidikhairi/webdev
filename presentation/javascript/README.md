# JavaScript — Marp deck

Session 4 of the intro-to-web-development course. Same doodle theme as the other
decks. Builds on the `resume.html` page from sessions 1–3 and adds behaviour with
plain JavaScript — no libraries, no build step.

## Sections (45 slides, deliberately basic)

1. **Meet JavaScript** — HTML vs CSS vs JS, what JS can do, where it runs, the browser console
2. **Your first script** — the three ways to add JS, external files, `console.log` / `alert` / `prompt`, `let` and `const`, types, template literals
3. **Data & decisions** — operators, `===`, `if` / `else if` / `else`, `&&` / `||` / `!`
4. **Functions & events** — parameters and return values, arrow functions, event types, `addEventListener`
5. **The DOM** — the page as a tree, `querySelector` / `querySelectorAll`, `textContent`, `style`, `classList`, `value`, creating and removing elements
6. **Practice** — 5-question quiz, then build a study checklist (starter page + script, data → page pattern, add/tick/delete, `localStorage`); bonus `tp06/` snow-effect project
7. **Recap** — the essentials, a debugging checklist, next steps

Flexbox/grid, `async`/`await`, fetch and frameworks were left out on purpose; the
goal is one small page that reacts to the user.

## Files

```
presentation/javascript/
├── slides.md                    # the presentation (edit this)
├── theme.css                    # doodle theme + a .console helper
├── slides.pdf                   # rendered deck (generated)
├── slides.html                  # rendered deck, browser presentation (generated)
├── assets/                      # fonts + OpenMoji icons (copied from ../css)
└── examples/
    └── counter.example.html     # smallest interactive page (one file)
```

The full sample project lives outside the deck, in **`tp05/`**:

```
tp05/
├── index.html   # heading, form, filters, task list
├── style.css    # the look
└── script.js    # commented logic: array, render(), events, localStorage
```

A second, more visual project is **`tp06/`** — a snow effect built with
`createElement`, random values and a CSS keyframe animation, plus a toggle, an
intensity slider and `prefers-reduced-motion` support.

## Build

```bash
cd presentation/javascript
marp --no-stdin slides.md --theme theme.css --html --allow-local-files -o slides.html
marp --no-stdin slides.md --theme theme.css --html --allow-local-files -o slides.pdf
```

Add `--images png` to review every slide as an image. For a live preview use
`--preview` (and stop it with `Ctrl+C`).

## Notes

- `theme.css` and `assets/` are copies from `../css`; the end of `theme.css` adds
  `.console` for the fake browser-output boxes.
- Everything uses `const` first and `let` only when needed. `var` is mentioned
  only to say "forget it".
- Code examples use `===`, `textContent` and `addEventListener` from the start.
- The project keeps state in one array and redraws with one `render()` function —
  intentionally simple, not a framework pattern.
- Check the code in a real browser before teaching: open `tp05/index.html`, add a
  task, reload, and confirm it is still there.
