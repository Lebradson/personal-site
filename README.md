# Personal Site

A single-page personal/portfolio site. Static HTML, CSS, and vanilla ES modules —
**no build step, no npm, no framework.** All content lives in JSON; the HTML holds
only layout shells and JavaScript renders the sections. To update the site you edit
`content/en.json`, not the markup.

Sections: Hero · About + News · Research · Projects · Teaching & Service · Contact

Features: light/dark theme with persistence, EN/ZH language toggle, scroll progress
bar, scrollspy nav, expandable cards, back-to-top, print stylesheet.

---

## Quick start

```bash
# 1. install the Live Server extension when VS Code prompts you
# 2. right-click index.html in the sidebar -> "Open with Live Server"
```

Or serve it from the terminal:

```bash
python3 -m http.server 5501
# then open http://localhost:5501
```

> **You must serve the folder over HTTP.** Opening `index.html` directly as a
> `file://` URL will show a "Content failed to load" message, because browsers
> block `fetch()` of local JSON under the file protocol. This is the single most
> common thing to trip over when reopening the project after a break.

---

## Project structure

```
personal-site/
├─ index.html                 layout shells only — rarely edited
├─ .nojekyll                  stops GitHub Pages from running Jekyll
├─ content/
│  ├─ en.json                 ← YOUR CONTENT LIVES HERE
│  ├─ zh.json                 same shape, translated strings
│  └─ schema.json             optional: enables JSON autocomplete in VS Code
├─ assets/
│  ├─ css/
│  │  ├─ tokens.css           colors, fonts, spacing, radii  ← style changes here
│  │  ├─ base.css             reset, typography, focus rings, print
│  │  ├─ components.css       buttons, cards, badges, tags, marks, expanders
│  │  └─ sections.css         per-section layout + responsive breakpoints
│  ├─ js/
│  │  ├─ main.js              boot: load JSON, render, init UI
│  │  ├─ render.js            one function per section
│  │  ├─ theme.js             light/dark toggle + localStorage
│  │  ├─ i18n.js              language toggle + static string filling
│  │  └─ ui.js                progress bar, scrollspy, back-to-top, expanders
│  ├─ img/
│  │  ├─ portrait.jpg         square, ~600x600
│  │  ├─ research/            16:10 images
│  │  └─ projects/            4:3 thumbnails
│  ├─ svg/
│  │  ├─ watermark.svg        faint line-art background
│  │  └─ favicon.svg
│  └─ files/cv.pdf
└─ .vscode/
   ├─ settings.json           format-on-save, Live Server port, JSON schema
   └─ extensions.json         recommends Live Server + Prettier
```

---

## Editing content

Everything is in `content/en.json`. Open it, overwrite the placeholders, save,
and the browser reloads.

### Adding a project

Paste a new object into the `projects` array and drop a 4:3 thumbnail into
`assets/img/projects/`:

```json
{
  "kind": "Tool",
  "year": "2026",
  "status": "wip",
  "title": "Project Title",
  "thumb": "assets/img/projects/three.jpg",
  "note": "Optional inline note with an info icon.",
  "stack": ["Python", "WebGL"],
  "role": "Solo project · design and implementation",
  "links": {
    "live": "https://example.com",
    "repo": "https://github.com/you/repo",
    "demo": "",
    "writeup": ""
  },
  "detail": "Long-form detail, hidden behind the chevron until expanded."
}
```

**Every optional field degrades gracefully.** Omit `status`, `note`, `thumb`, or
`detail`, or leave any of the four `links` empty, and the renderer skips it — no
empty pills, no dead buttons. This is deliberate, so half-filled records look
finished while you build the site up over time.

`status` accepts `"wip"` or `"shipped"`; the label text comes from `ui.wip` /
`ui.shipped`, so rename or add states there.

### Adding a news item

Newest first:

```json
{ "date": "Sep 2026", "text": "Something worth noting." }
```

### Text mini-syntax

Most string fields are passed through a tiny Markdown-ish parser:

| Write            | Renders                     |
|------------------|-----------------------------|
| `**text**`       | **bold**                    |
| `*text*`         | *italic*                    |
| `==text==`       | red highlighter mark        |
| `[label](url)`   | link                        |

Additionally, `{word}` works in `about.thesis` only, producing the outlined red
chip around a verb — e.g. `"I build systems that {sense} and {intervene}."`

All other input is HTML-escaped, so `<` and `&` in your text are safe.

---

## Changing the look

Almost every visual change is one line in `assets/css/tokens.css`.

The palette is **red / white / black**, and it follows one rule:
**black carries structure, red is punctuation.** Section rules, headings, and body
text are near-black. Red is reserved for the nav active state, buttons, highlighter
marks, News dates, the portrait ring, and the progress bar. Swap `--accent` and all
of those change together.

| Token          | Light     | Dark      | Used for                          |
|----------------|-----------|-----------|-----------------------------------|
| `--bg`         | `#FFFFFF` | `#0B0B0C` | page background                   |
| `--bg-alt`     | `#F4F4F5` | `#141416` | contact band                      |
| `--surface`    | `#FFFFFF` | `#17171A` | cards                             |
| `--ink`        | `#0A0A0A` | `#FAFAFA` | headings, structural rules        |
| `--text`       | `#18181B` | `#E8E8ED` | body copy                         |
| `--muted`      | `#6B6B70` | `#9B9BA1` | secondary text                    |
| `--faint`      | `#A1A1A6` | `#6B6B70` | de-emphasized text                |
| `--accent`     | `#C8102E` | `#FF4D4D` | buttons, links, active nav        |
| `--accent-ink` | `#8E0B20` | `#FF8080` | accent text on tinted backgrounds |

> **Don't collapse the two reds into one.** `#C8102E` scores ~6.3:1 on white
> (passes WCAG AA) but only ~3.6:1 on near-black, which is why dark mode lifts to
> `#FF4D4D`. If you change the accent, check both themes.

Fonts are system stacks — `--serif` (Georgia) for display, `--sans` (system UI) for
body. No network requests, no layout shift. To use a webfont, add the `<link>` in
`index.html` and change the token.

---

## Structural changes

### Adding a section

Three coordinated edits:

1. **`index.html`** — add the shell and a nav link:
   ```html
   <li><a href="#writing" data-i18n="nav.writing">Writing</a></li>

   <section class="section" id="writing">
     <div class="section-head"><h2 data-i18n="head.writing">Writing</h2></div>
     <div id="writing-list"></div>
   </section>
   ```
2. **`render.js`** — write `renderWriting(d)` and call it from `renderAll()`.
3. **Both JSON files** — add `nav.writing`, `head.writing`, and a `writing` array.

Scrollspy needs no changes: it derives its targets from the nav's `href` values
rather than a hardcoded list.

### Removing the language toggle

Delete `#lang-btn` from `index.html`, remove the `initLangToggle(paint)` line from
`main.js`, and delete `content/zh.json`. Everything else keeps working.

### Renaming a section

Change the `id` in `index.html`, the matching nav `href`, and the element IDs the
renderer targets in `render.js`.

---

## How often you'll touch each file

| File                    | Frequency                             |
|-------------------------|---------------------------------------|
| `content/en.json`       | Constantly — this is the content      |
| `assets/img/`           | When adding a project or thread       |
| `assets/css/tokens.css` | Occasionally — color and type         |
| `assets/css/sections.css` | Rarely — layout                     |
| `index.html`            | Almost never — adding/removing sections |
| `assets/js/render.js`   | Only when adding a new field type     |

---

## Deploying

Static folder, so any host works.

### GitHub Pages

```bash
git init
git add -A
git commit -m "Initial site"
git branch -M main
git remote add origin https://github.com/YOU/YOU.github.io.git
git push -u origin main
```

A repo named `YOU.github.io` publishes at `https://YOU.github.io`. The `.nojekyll`
file prevents Jekyll from processing the build. For a project repo instead, enable
Pages in Settings and expect a `/repo-name/` path prefix.

### Netlify / Cloudflare Pages

Both accept a drag-and-dropped folder. No build command, publish directory `/`.

Before going live: replace the `og:` meta tags and `<title>` in `index.html`, add a
real `favicon.svg`, and confirm `assets/files/cv.pdf` is the version you want public.

---

## Troubleshooting

| Symptom | Cause and fix |
|---|---|
| "Content failed to load" | Opened via `file://`. Serve it — Live Server or `python3 -m http.server`. |
| Blank page, console `SyntaxError` in JSON | Trailing comma or unescaped quote in `en.json`. VS Code underlines it. |
| Nav underline switches too early/late | Tune `rootMargin: "-45% 0px -50% 0px"` in `ui.js` → `initScrollSpy()`. |
| Nav background is opaque, not blurred | Browser lacks `color-mix()`. The `@supports not` fallback is working as intended. |
| Theme flashes wrong color on load | The inline script in `<head>` must stay in `<head>`, before the stylesheets render. |
| Card won't expand | The `detail` / `body` field is empty, so no chevron renders. |
| Images don't appear | Paths in JSON are relative to project root, e.g. `assets/img/projects/one.jpg`. |

---


## Accessibility notes

Kept working, worth not breaking: `:focus-visible` rings on all interactive
elements, `aria-current` on the active nav link, `aria-expanded` on expanders,
`aria-label` on every icon-only button, alt text driven from JSON rather than
hardcoded, and a `prefers-reduced-motion` block that collapses all transitions and
disables smooth scrolling.

If you add interactive elements, match those patterns — particularly `aria-label` on
anything icon-only, since a bare `<button>` with an SVG inside announces as nothing
to a screen reader.

---

## Conventions

- Two-space indentation, enforced by Prettier on save.
- CSS custom properties for anything appearing more than once; no hardcoded hex
  values outside `tokens.css`.
- BEM-ish class names: `.pcard`, `.pcard-main`, `.pcard-thumb`.
- ES modules with named exports; one concern per file.
- All user-facing strings live in JSON, never in JS or HTML — this is what keeps
  the language toggle working.

---

## Known constraints

- `color-mix()` in the nav background is recent CSS. An `@supports not` fallback
  drops to an opaque background on older browsers.
- On viewports under 48rem the nav links hide entirely rather than becoming a
  hamburger menu. Sections remain reachable by scrolling and the monogram returns
  to top.
- `content/zh.json` must keep byte-identical keys to `en.json`. A missing key
  renders as empty rather than falling back to English.

---

## License

Code: do as you like. Content, images, and CV: yours — replace before publishing.