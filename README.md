# bradysouma.com

My personal site, live at **https://bradysouma.com**.

It is a single page built from plain HTML, CSS, and JavaScript modules: **no build
step, no npm, no framework.** All the text, images, and links live in
`content/en.json`. The HTML only holds empty layout shells, and JavaScript fills
them in from the JSON. To change what the site says, edit `content/en.json`, not
the HTML.

**Sections:** Hero · About + Life Updates · Professional (Research, Engineering
Projects) · Creative (Podcast, Debunking) · Outreach (Community Service) · Contact

**Features:** light and dark themes (remembered per visitor), collapsible sections,
"Read More" pop-ups with images and captions, rotating photo and media carousels,
"coming soon" switches for unfinished content, scroll progress bar, active-section
highlighting in the nav, and a back-to-top button.

---

## Quick start

The site must be served over HTTP. Opening `index.html` directly (a `file://` URL)
shows "Content failed to load", because browsers block loading local JSON that way.

In VS Code: install the **Live Server** extension when prompted, then right-click
`index.html` → **Open with Live Server**.

Or from the terminal, in the project folder:

```bash
python3 -m http.server 5501
# then open http://localhost:5501
```

---

## Hidden content and how to bring it back

Some finished-but-not-ready content is switched off rather than deleted. The text,
images, and links all stay in the files so you can keep editing them, and each item
comes back by changing one or two lines.

| What is hidden | Where the switch is | How to turn it back on |
|---|---|---|
| Buzz to Stay Hydrated: "Read More" write-up and photo | `content/en.json` → that project's `"comingSoon": true` | Delete the line |
| Podcast episodes (Creative → Producer Mindset) | `content/en.json` → `creative.producer.comingSoon` | Delete the line, or release episodes one at a time |
| Debunking videos (Creative → Debunking) | `content/en.json` → `creative.debunking.comingSoon` | Delete the line, or release videos one at a time |
| Podcast (mic) social icon | `content/en.json` → `hero.socials`, the `mic` entry has an empty `url` | Fill in the URL |
| YouTube social icon | `content/en.json` → `hero.socials`, the `youtube` entry has an empty `url` | Put back `https://www.youtube.com/@bradysouma9861/` |
| French version and FR button | `assets/js/i18n.js` (`LANGS`) and `index.html` (`hidden` on `#lang-btn`) | Change both, see below |
| "Initiatives I Produce" subsection (Outreach) | Commented out in `index.html` and `assets/js/render.js` | Uncomment both, see below |

### Buzz to Stay Hydrated

The card shows an "In progress" badge, a "Coming soon" image tile, and a
"Coming soon" label in place of the "Read More" button. The full write-up is still
under `details` in `en.json`.

To publish it:

1. Delete `"comingSoon": true,` from the project.
2. Point `"thumb"` at a real photo. `assets/img/projects/buzz-to-stay-hydrated/buzz.jpg` does not exist
   yet, and the card would show a broken image without one.
3. Optionally change `"status": "wip"` to `"shipped"`, or delete it to remove the badge.
4. Review the write-up first. Parts of it, such as the adaptive reminders and
   learning algorithms, describe an earlier idea and may not match the bracelet.

`"comingSoon"` works on any engineering project. Use `true` for "Coming soon" or a
year such as `"2027"` for "Coming 2027".

### Podcast episodes and Debunking videos

Each section has `"comingSoon": "2027"`. While it is set, the carousels still rotate
through every title and description, but each item shows a placeholder tile and a
"Coming 2027" label. The play button, the Listen or Watch button, and the
date and duration are hidden.

- **Release everything in a section:** delete its `"comingSoon"` line.
- **Release one item at a time:** leave the section's `"comingSoon"` in place and
  add `"released": true` to that episode or video.

Before releasing any item, give it real values for:

- `"image"`: the cover art or thumbnail. None of the current files exist
  (`assets/img/creative/podcast/ep1.jpg` and so on).
- `"url"`: the episode or video link. **The current links are placeholders.**
  The podcast links point to `anchor.fm/your-podcast-link`, and the first Debunking
  video links to a Rick Astley music video (`dQw4w9WgXcQ`).
- `"date"` and `"duration"` (podcast only): shown above the title once released.

### Social icons

Any entry in `hero.socials` with an empty `"url"` is hidden, both in the hero and in
the footer. The podcast (mic) and YouTube icons are hidden this way. Fill in its URL and it
appears.

### French version

The FR button is hidden, and every visitor gets English, including people who chose
French before. `content/fr.json` is untouched, but it is out of date: it has older
projects and About text, no podcast or video carousels, and several missing images.
Update it before turning it back on.

To turn it back on:

1. `assets/js/i18n.js`: change `export const LANGS = ["en"];` to
   `export const LANGS = ["en", "fr"];`
2. `index.html`: remove `hidden` from
   `<button class="icon-btn lang-btn" id="lang-btn" ... hidden>FR</button>`.

### "Initiatives I Produce" (Outreach)

This subsection was hidden before the other items and is switched off in code
rather than in JSON. Its text is in `outreach.initiatives` in `en.json`, but its
photos are placeholders that do not exist (`assets/img/outreach/initiatives/stem-1.jpg` and so on),
and each one has a visible "Placeholder — replace with a photo…" caption.

To turn it back on:

1. Replace the `imageCarousel` entries with real photos, and delete or rewrite the
   placeholder captions.
2. `index.html`: remove the `<!--` and `-->` around the "Initiatives I Produce"
   `subsection` block in the Outreach section.
3. `assets/js/render.js`: in `renderOutreach()`, remove the `//` from the line that
   fills `initiatives-list`.

---

## Project structure

```
personal-site/
├─ index.html              layout shells and page metadata; rarely edited
├─ CNAME                   custom domain for GitHub Pages (bradysouma.com)
├─ .nojekyll               stops GitHub Pages from running Jekyll
├─ content/
│  ├─ en.json              ← ALL SITE CONTENT LIVES HERE
│  ├─ fr.json              French version (hidden for now, out of date)
│  ├─ zh.json              empty, unused
│  └─ schema.json          empty, unused
├─ assets/
│  ├─ css/
│  │  ├─ tokens.css        colors, fonts, spacing, radii (most style changes go here)
│  │  ├─ base.css          reset, typography, section layout, print styles
│  │  ├─ components.css    buttons, icons, cards, badges, tags, "coming soon" label, pop-up
│  │  ├─ sections.css      hero, about, research and project cards, outreach, contact
│  │  └─ carousel.css      podcast, video, and photo carousels
│  ├─ js/
│  │  ├─ main.js           startup: load JSON, render, start the UI
│  │  ├─ render.js         builds each section from the JSON
│  │  ├─ carousel.js       carousel rotation, arrows, dots
│  │  ├─ theme.js          light/dark toggle
│  │  ├─ i18n.js           language loading (English only for now)
│  │  └─ ui.js             progress bar, nav highlighting, back-to-top, collapsible sections
│  ├─ img/                 images, one folder per part of the site (see Images)
│  ├─ files/               resume PDF(s)
│  └─ svg/                 watermark (favicon.svg is the old, unused template icon)
└─ .vscode/                editor settings (format on save, Live Server port)
```

---

## Editing content (`content/en.json`)

Save the file and the browser reloads (with Live Server). Image paths are relative
to the project root, for example `assets/img/projects/making-it-electric/bike1.jpeg`.

### Text formatting

Most text fields support a small formatting syntax:

| Write | Shows as |
|---|---|
| `**text**` | **bold** |
| `*text*` | *italic* |
| `==text==` | highlighted |
| `[label](url)` | link |

In `about.thesis` only, `{word}` makes that word bold, for example
`"I help {build systems} that bring medical technology to {home}."`

Everything else is shown as plain text, so characters like `<` and `&` are safe.

### Hero, About, and Life Updates

- `meta`: your name, role line, portrait, and the "Last updated" date in the footer.
  **Update `lastUpdated` when you make changes.**
- `hero`: the greeting (`kicker`), schools (`affiliation`), keywords, the Email and
  CV buttons (`actions`), and the social icons (`socials`). The CV opens in a new tab.
  A social icon with an empty `url` is hidden.
- `about`: `paragraphs` and the closing `footnote` (same size as the paragraphs).
  An optional large headline, `thesis`, is currently removed; add it back to show it.
- `news`: Life Updates, newest first: `{ "date": "Sep 2026", "text": "..." }`

### Experience (`professional.experience`)

An `intro` line and a list of roles, newest first. Each role has `org`, `role`,
`place`, `date`, an optional italic `summary`, and `points` (bullets, markdown allowed):

```json
{ "org": "Apple", "role": "Engineering Intern, Motion Sensing", "place": "Cupertino, CA",
  "date": "Summer 2025", "points": ["...", "..."] }
```

### Research projects (`professional.research.items`)

Cards appear in the order they are listed. Keep the newest project first (the same
goes for engineering projects). Research images are shown whole,
without cropping, which suits diagrams.

```json
{
  "category": "WEARABLES",
  "tagline": "Muscle Damage · Version 2",
  "title": "Project title",
  "img": "assets/img/research/my-project/example.png",
  "body": "One or two sentences shown on the card.",
  "tags": [{ "label": "PCB Design", "tone": "ink" }, { "label": "BLE" }],
  "details": { "sections": [ ... ] }
}
```

`"tone": "ink"` gives a tag a filled background. Without it the tag is outlined.

### Engineering projects (`professional.engineering`)

`intro` is the paragraph under the "Engineering Projects" heading. Each item in
`items` is one card. Engineering photos are cropped to fill their slot.

```json
{
  "kind": "Project",
  "year": "2024",
  "status": "wip",
  "comingSoon": true,
  "title": "Project title",
  "thumb": "assets/img/projects/my-project/example.jpg",
  "note": "Optional line with an info icon.",
  "role": "Personal project · design and implementation",
  "stack": ["Python", "C"],
  "links": { "live": "", "repo": "", "demo": "", "writeup": "" },
  "detail": "Summary shown on the card.",
  "details": { "sections": [ ... ] }
}
```

- Every field except `title` is optional. Anything left out or empty is skipped,
  so there are no blank labels or dead buttons.
- `status`: `"wip"` shows "In progress", `"shipped"` shows "Shipped". The label text
  comes from `ui.wip` and `ui.shipped`.
- `comingSoon`: see [Hidden content](#hidden-content-and-how-to-bring-it-back).
- `links`: any link you fill in becomes a button.

### "Read More" pop-ups (`details.sections`)

Research and engineering projects with a `details` object get a "Read More" button.
Each section in `sections` can have:

```json
{
  "title": "PCB design",
  "paragraphs": ["First paragraph.", "Second paragraph."],
  "image": "assets/img/research/my-project/board.png",
  "caption": "Caption for the single image above.",
  "images": [
    "assets/img/research/my-project/no-caption.png",
    { "src": "assets/img/research/my-project/top.png", "caption": "Top of the board" }
  ],
  "list": ["Bullet one", "Bullet two"]
}
```

Within a section, things always appear in this order, whatever their order in
the JSON: title, paragraphs, `image`, `images`, then `list`. Captions are optional
and support the text formatting above.

### Creative (`creative.producer`, `creative.debunking`)

Each section's `carousel` is the list of rotating podcast episodes or videos:
`title`, `description`, `url`, `image`, plus `date` and `duration` for podcast
episodes. Both sections are currently set to "Coming 2027" (see
[Hidden content](#hidden-content-and-how-to-bring-it-back)).

The `intro` and `items` fields in these sections are not shown anywhere on the page.

### Outreach (`outreach.community.items`)

Every program's photos are combined into **one** carousel at the top of the
section, and each photo is captioned with its program's title unless it has its own
caption. The programs are listed as small cards below it.

Each program has `title`, `meta` (for example place and years), `body`, and an
`imageCarousel` of photos: `{ "image": "...", "caption": "optional", "alt": "optional" }`.
The photos rotate automatically every 5 seconds.

### Contact (`contact`)

`email`, `address` (one line per entry), and the "Let's Connect" box
(`blurbTitle`, `blurb`).

The background photo is set in `assets/css/sections.css` (search for
`brady-contact.jpg`). To change it, swap in a new image, ideally a resized copy
around 2000 px wide (see [Images](#images)). The two percentages in the
`linear-gradient` control how faded the photo looks.

---

## Images

Images are grouped by where they appear on the site:

```
assets/img/
├─ profile/                       hero portrait (also the link-preview image)
├─ icon/                          site icon (browser tab, Google results, phone home screen)
├─ research/
│  ├─ bioimpedance-v1/            Monitoring Muscle Fatigue (Version 1) — card image, also used by Version 3
│  ├─ bioimpedance-v2/            Wearable Bioimpedance Device (Version 2)
│  └─ pulse-sensing/              Irregular Pulse Sensing Device
├─ projects/
│  ├─ making-it-electric/         Making It Electric
│  ├─ keep-it-organized/          Keep It Always Organized
│  └─ buzz-to-stay-hydrated/      (create when ready) Buzz to Stay Hydrated → buzz.jpg
├─ creative/
│  ├─ podcast/                    (create when ready) episode art → ep1.jpg, ep2.jpg, ep3.jpg
│  └─ debunking/                  (create when ready) video thumbnails → thumb1.jpg …
├─ outreach/
│  ├─ community-wellness/         Community Development & Youth Holistic Wellness
│  ├─ tmcf/                       Ambassador & Student Advocate (TMCF)
│  └─ initiatives/                (create when ready) Initiatives I Produce → stem-1.jpg …
├─ contact/                       Contact background (brady-contact.jpg) and its full-size original
└─ unused/                        images not shown anywhere on the site
```

- Put a new image in the folder for the section it belongs to. For a new project,
  make a new subfolder named after it.
- Folders marked "create when ready" don't exist yet. The JSON already points to
  those file names, so a matching image appears as soon as you add it and turn the
  item on.
- Some section folders also hold alternate shots that aren't on the site right now
  (for example `pulse3.png` or `rack.jpe`).
- **File names must match exactly, including the extension.** `bike2.jpg` and
  `bike2.jpeg` are different files, and the live site is case-sensitive.
- Keep photos small. A phone photo can be 4 MB or more, which slows the page.
  On a Mac, this makes a web-sized copy:

  ```bash
  sips -Z 2000 -s format jpeg -s formatOptions 72 big-photo.jpeg --out small-photo.jpg
  ```

---

### Site icon

The icon comes from `assets/img/icon/` and uses two versions of the "I PRODUCE"
artwork:

- **Small sizes** (`icon-32.png`, `icon-48.png`), used in browser tabs and Google
  results: just "IP", cut from the artwork so it stays readable when tiny.
  The square original is `ip-source.png`.
- **Large sizes** (`icon-180.png` for the iPhone home screen, `icon-512.png` for
  high-resolution screens): the full "I PRODUCE". The original is
  `i-produce-source.png`.

To regenerate a size from a square image:

```bash
sips -Z 48 -s format png square.png --out assets/img/icon/icon-48.png
```

Google can take days or weeks to show a new icon in search results.

## Changing the look

Colors, fonts, and spacing are set in `assets/css/tokens.css`. The palette is
monochrome, with a muted gold (`--amber`) used only for status labels such as
"In progress" and "Coming soon".

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--bg` | `#FFFFFF` | `#0C0C0C` | page background |
| `--bg-alt` | `#C7C5C2` | `#171716` | contact band |
| `--surface` | `#E7E4E1` | `#121212` | cards |
| `--ink` | `#101010` | `#F5F3F1` | headings, filled buttons and icons |
| `--text` | `#1A1A1A` | `#E7E1DB` | body text |
| `--muted` | `#5E5A55` | `#B0AAA5` | secondary text, icons in dark mode |
| `--faint` | `#8B857F` | `#8B857F` | de-emphasized text |
| `--amber` | `#7A6A46` | `#D6C3A1` | "In progress" and "Coming soon" labels |

The Email and CV buttons, the round social icons, and the Listen and Watch buttons
all share one style: filled black in light mode, outlined gray in dark mode, with
the same hover lift. Those styles are at the top of `assets/css/components.css`.

Fonts are system fonts (SF Pro on Apple devices), so nothing is downloaded.

---

## Publishing changes

The site is hosted on **GitHub Pages** from the `main` branch of
`github.com/Lebradson/personal-site`, using the custom domain in `CNAME`.

1. **Check that the JSON is valid.** A broken `en.json` takes down every section of
   the live site:

   ```bash
   python3 -c "import json; json.load(open('content/en.json')); print('valid')"
   ```

2. Commit and push:

   ```bash
   git add -A
   git commit -m "Describe the change"
   git pull --rebase
   git push
   ```

   `git pull --rebase` picks up anything changed on GitHub first, such as the
   `CNAME` file. To make rebase the default for every pull, run
   `git config --global pull.rebase true` once.

3. The live site updates within a minute or two. Browsers may keep the old version
   for up to 10 minutes; press **Cmd + Shift + R** or use a private window to see
   the new one.

---

## Troubleshooting

| Problem | Cause and fix |
|---|---|
| "Content failed to load" | Either the page was opened as a `file://` URL (serve it instead, see Quick start), or `en.json` has an error. The message underneath says which. Run the JSON check above. |
| Broken image | The path in the JSON doesn't match the file name exactly. Check the extension (`.jpg` / `.jpeg` / `.png`) and capitalization. |
| A "Read More" button is missing | The item has no `details`, or it has `"comingSoon"` set. |
| Change isn't showing on the live site | Wait a couple of minutes, then hard refresh (Cmd + Shift + R). Run `git status` to confirm the change was pushed. |
| Push rejected ("divergent branches") | GitHub has a commit you don't have yet. Run `git pull --rebase`, then `git push`. |

---

## Housekeeping

Files in the repository that can be cleaned up:

- `assets/js/{main.js,render.js,theme.js,i18n.` is a stray empty file created by
  a mistyped command. It is safe to delete.
- `assets/files/resume_fa26.pdf` is an older resume that is no longer linked
  anywhere, but it is still publicly reachable at its URL. Delete it if you don't
  want it online.
- `content/zh.json` and `content/schema.json` are empty and unused.
- `assets/img/unused/` holds images that aren't shown anywhere: old screenshots,
  `tapeout.png`, `arm.png`, and others. Delete any you don't need.
- `assets/img/contact/brady.jpeg` is the 4 MB original of the contact background.
  The site only loads the smaller `brady-contact.jpg`, so the original doesn't need
  to be committed.

---

## Accessibility

Worth keeping when you make changes: visible keyboard focus outlines, the active
nav link marked for screen readers, labels on every icon-only button, image alt
text taken from the JSON, and reduced motion for visitors who turn off animations
in their system settings. If you add an icon-only button, give it an `aria-label`,
or screen readers announce it as nothing.
