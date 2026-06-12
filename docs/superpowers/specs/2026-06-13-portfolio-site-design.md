# Portfolio Website Design — moises-robotics.github.io

**Date:** 2026-06-13
**Status:** Approved by Moises (pending final spec review)

## Goal

A personal portfolio site for Moises Clint M. Balbuena (BS Robotics Engineering,
Ateneo de Davao University), hosted on GitHub Pages as a **user site**:
repo `moises-robotics.github.io`, served at https://moises-robotics.github.io.

**Audience:** recruiters/employers (primary) and fellow makers/engineers.

## Stack & Hosting

- Plain HTML + CSS + small vanilla JS. **No build step, no framework, no toolchain.**
- Served directly from the `main` branch via GitHub Pages.
- Structure must stay disciplined (shared CSS, one detail-page template, card
  blocks defined in one obvious commented place) so migrating to a static site
  generator later is easy if the site outgrows this.

## Visual Style — "Warm dark editorial"

- Dark mode only. Warm charcoal background palette (`#16181d` / `#1d2026` family),
  amber accent (`#f0a05a`), off-white text (`#f5f0e8`), muted gray secondary text.
- Serif headlines (Georgia or similar), clean sans-serif body (Inter/system-ui).
- Rounded pill buttons. Subtle borders (`#26282e`–`#44474f`) to separate sections.
- All theme colors defined as CSS variables at the top of `css/style.css`.

## File Structure

```
moises-robotics.github.io/
├── index.html              # landing page
├── css/style.css           # all styling; theme variables at top
├── js/main.js              # smooth scroll, card-row arrows, small touches
├── assets/                 # images (placeholder SVGs initially)
├── projects/
│   ├── _template.html      # copy to add a new project
│   ├── robotics-1.html, robotics-2.html, robotics-3.html
│   ├── ai-1.html, ai-2.html, ai-3.html
│   └── printing-1.html, printing-2.html, printing-3.html
└── beyond/
    ├── running.html
    ├── reading.html
    └── hiking.html
```

## Landing Page (`index.html`, one continuous scroll)

1. **Hero**
   - Name: "Moises Clint Balbuena" (serif headline)
   - Role line: "Robotics · AI · 3D Printing" (amber, uppercase, letterspaced)
   - One-sentence intro, max one sentence — deliberately non-wordy. Seed:
     "Robotics Engineering student at Ateneo de Davao. I build things that
     move, think, and take shape."
   - Three pill buttons:
     - **View Projects ↓** — smooth-scrolls to the Robotics section (anchor, not a page)
     - **GitHub** → https://github.com/moises-robotics (new tab)
     - **LinkedIn** → https://www.linkedin.com/in/moises-balbuena (new tab)
   - Subtle scroll cue at the bottom of the hero.

2. **Portfolio sections** — `01 — Robotics`, `02 — AI`, `03 — 3D Printing`
   - Each: amber uppercase section label + horizontally scrollable card row.
   - Cards: large clickable image-backed links with dark gradient and title
     overlay (text over picture). Drag/swipe + arrow buttons on desktop,
     native horizontal scroll on mobile.
   - Each card navigates to its detail page in `projects/`.
   - 3 placeholder projects per section at launch (9 total), named generically
     ("Robotics Project 1", etc.) with gray placeholder images, clearly marked
     for later replacement.

3. **Beyond the Lab** — hobbies as a fourth card row (smaller cards):
   Running, Reading, Hiking. Each card is clickable and opens its own page in
   `beyond/` where Moises will write about the hobby.

4. **Footer**
   - Email: mcmbalbuena@addu.edu.ph
   - Location: "Davao City, Philippines" (city-level only)
   - GitHub + LinkedIn links
   - **Privacy rule: no phone number, no street address anywhere on the site.**

## Detail Pages (shared template)

One template (`projects/_template.html`) used by all 12 subpages:

- Top bar: "← Back to portfolio" (links to `index.html` with the section anchor)
  and the site name.
- Category label (amber uppercase): Robotics / AI / 3D Printing — or
  "Beyond the Lab" for hobby pages.
- Title (serif).
- Tech tag chips (e.g., C++, Arduino) — omitted on hobby pages.
- Hero image / demo-GIF slot.
- Body headings: **Overview**, **Build / How it works**, **Results** — with
  placeholder text at launch. Hobby pages use the same shell with freeform body
  text instead of the three headings.

## Workflow: Adding a Real Project Later

1. Copy `projects/_template.html` → `projects/<slug>.html`, fill in content.
2. Add photo(s) to `assets/`.
3. Add one card block to the right section in `index.html` — the card block
   format is documented in an HTML comment at the top of each section.

## Publishing

- Local repo already initialized at `C:\Users\Moi\Documents\Code\Portfolio`.
- GitHub CLI (`gh`) is not installed. At implementation time, either:
  a) Moises creates the empty repo `moises-robotics.github.io` on github.com
     and Claude pushes to it, or
  b) install `gh` via winget and create/push from the terminal.
- GitHub Pages user sites serve automatically from `main` once the repo exists.

## Testing / Verification

- Static site: open `index.html` directly in a browser at each milestone.
- Check responsive behavior at mobile widths (DevTools responsive mode);
  card rows must scroll natively on touch.
- Before pushing: verify all 12 cards link to existing pages, all back-links
  work, and there are no dead links or missing assets.
- After first deploy: verify the live URL renders correctly.

## Out of Scope (for now)

- Light mode, CV download button, contact form, analytics, blog.
- Real project content — Moises adds it later; site ships with placeholders.
