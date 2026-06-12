# Portfolio Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and publish moises-robotics.github.io — a dark-mode, single-scroll portfolio landing page with three horizontally scrollable project sections, a hobbies section, and 12 detail subpages, per the spec at `docs/superpowers/specs/2026-06-13-portfolio-site-design.md`.

**Architecture:** Plain static HTML/CSS/vanilla JS served from the repo root by GitHub Pages (user site, `main` branch). One shared stylesheet with theme variables, one detail-page template cloned for all subpages, one small JS file for card-row arrows.

**Tech Stack:** HTML5, CSS3 (custom properties, scroll-snap), vanilla JS. No build step. Git + GitHub Pages.

**Testing note:** This is a zero-logic static site, so classic TDD does not apply. Each task ends with a concrete browser/script verification step instead — treat those as the tests; do not skip them.

**Working directory:** `C:\Users\Moi\Documents\Code\Portfolio` (repo already initialized, branch `main`). All paths below are relative to it.

---

### Task 1: Theme stylesheet and placeholder image

**Files:**
- Create: `css/style.css`
- Create: `assets/placeholder.svg`

- [ ] **Step 1: Create `css/style.css`** with exactly this content:

```css
/* ===== Theme: warm dark editorial =====
   All colors live here. Change a variable, change the site. */
:root {
  --bg: #16181d;
  --bg-2: #1d2026;
  --border: #26282e;
  --border-2: #44474f;
  --text: #f5f0e8;
  --muted: #a8a29a;
  --faint: #5c5f66;
  --accent: #f0a05a;
  --serif: Georgia, 'Times New Roman', serif;
  --sans: Inter, system-ui, -apple-system, 'Segoe UI', sans-serif;
}

* { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body { background: var(--bg); color: var(--text); font-family: var(--sans); line-height: 1.6; }
.container { max-width: 1000px; margin: 0 auto; padding: 0 24px; }

/* ===== Hero ===== */
.hero {
  min-height: 92vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: linear-gradient(160deg, var(--bg) 0%, var(--bg-2) 100%);
}
.hero h1 { font-family: var(--serif); font-size: clamp(2.2rem, 6vw, 3.4rem); font-weight: 600; }
.kicker { color: var(--accent); text-transform: uppercase; letter-spacing: 3px; font-size: 0.85rem; margin-top: 10px; }
.intro { color: var(--muted); max-width: 540px; margin-top: 18px; }
.btn-row { display: flex; gap: 12px; margin-top: 32px; flex-wrap: wrap; }
.btn { display: inline-block; border-radius: 999px; padding: 10px 24px; font-size: 0.95rem; text-decoration: none; transition: all 0.2s; }
.btn-primary { background: var(--accent); color: var(--bg); font-weight: 600; }
.btn-primary:hover { filter: brightness(1.12); }
.btn-ghost { border: 1px solid var(--border-2); color: var(--text); }
.btn-ghost:hover { border-color: var(--accent); color: var(--accent); }
.scroll-cue { margin-top: 56px; color: var(--faint); font-size: 0.9rem; }

/* ===== Portfolio shelves ===== */
.shelf { border-top: 1px solid var(--border); padding: 56px 0; }
.section-label { color: var(--accent); text-transform: uppercase; letter-spacing: 3px; font-size: 0.8rem; }

.row-wrap { position: relative; margin-top: 20px; }
.card-row {
  display: flex;
  gap: 16px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  padding-bottom: 10px;
  scrollbar-width: thin;
  scrollbar-color: var(--border-2) transparent;
}
.card {
  position: relative;
  flex: 0 0 260px;
  height: 170px;
  border-radius: 12px;
  overflow: hidden;
  scroll-snap-align: start;
  text-decoration: none;
}
.card img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.3s; }
.card::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, transparent 40%, rgba(0, 0, 0, 0.85)); }
.card-title { position: absolute; bottom: 14px; left: 16px; right: 16px; color: var(--text); font-weight: 600; z-index: 1; }
.card:hover img { transform: scale(1.05); }
.card.small { flex: 0 0 200px; height: 120px; }

.arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid var(--border-2);
  background: var(--bg-2);
  color: var(--text);
  font-size: 1rem;
  cursor: pointer;
  z-index: 2;
}
.arrow:hover { border-color: var(--accent); color: var(--accent); }
.arrow.left { left: -14px; }
.arrow.right { right: -14px; }
@media (hover: none) { .arrow { display: none; } }

/* ===== Footer ===== */
footer { border-top: 1px solid var(--border); padding: 32px 0 48px; color: var(--faint); font-size: 0.9rem; }
footer a { color: var(--muted); text-decoration: none; }
footer a:hover { color: var(--accent); }
.footer-line { display: flex; gap: 18px; flex-wrap: wrap; }

/* ===== Detail pages ===== */
.topbar { display: flex; justify-content: space-between; padding: 20px 0; border-bottom: 1px solid var(--border); }
.topbar a { color: var(--muted); text-decoration: none; }
.topbar a:hover { color: var(--accent); }
.detail { padding: 48px 0 72px; max-width: 760px; }
.detail h1 { font-family: var(--serif); font-size: 2.2rem; font-weight: 600; margin-top: 8px; }
.tags { display: flex; gap: 8px; margin-top: 14px; flex-wrap: wrap; }
.tag { background: var(--border); color: var(--muted); border-radius: 6px; padding: 4px 10px; font-size: 0.8rem; }
.detail-hero { width: 100%; border-radius: 12px; margin-top: 24px; display: block; }
.detail h2 { font-size: 1.2rem; margin-top: 36px; }
.detail p { color: var(--muted); margin-top: 10px; }
```

- [ ] **Step 2: Create `assets/placeholder.svg`** with exactly this content:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260">
  <rect width="400" height="260" fill="#2e3138"/>
  <rect x="170" y="80" width="60" height="60" rx="8" fill="none" stroke="#5c5f66" stroke-width="3"/>
  <circle cx="200" cy="110" r="12" fill="#5c5f66"/>
  <text x="200" y="190" fill="#5c5f66" font-family="sans-serif" font-size="16" text-anchor="middle">photo coming soon</text>
</svg>
```

- [ ] **Step 3: Verify the SVG renders**

Run: `Start-Process .\assets\placeholder.svg` — it should open in a browser showing a gray rectangle with "photo coming soon".

- [ ] **Step 4: Commit**

```powershell
git add css/ assets/
git commit -m "feat: add dark theme stylesheet and placeholder image"
```

---

### Task 2: Landing page and card-row JS

**Files:**
- Create: `index.html`
- Create: `js/main.js`

- [ ] **Step 1: Create `js/main.js`** with exactly this content:

```js
// Arrow buttons scroll their card row by ~80% of the visible width.
document.querySelectorAll('.row-wrap').forEach((wrap) => {
  const row = wrap.querySelector('.card-row');
  wrap.querySelectorAll('.arrow').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dir = btn.classList.contains('left') ? -1 : 1;
      row.scrollBy({ left: dir * row.clientWidth * 0.8, behavior: 'smooth' });
    });
  });
});
```

- [ ] **Step 2: Create `index.html`** with exactly this content:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Moises Clint Balbuena — Robotics · AI · 3D Printing</title>
  <meta name="description" content="Portfolio of Moises Clint Balbuena, Robotics Engineering student at Ateneo de Davao University.">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>

  <header class="hero">
    <div class="container">
      <h1>Moises Clint Balbuena</h1>
      <div class="kicker">Robotics &middot; AI &middot; 3D Printing</div>
      <p class="intro">Robotics Engineering student at Ateneo de Davao. I build things that move, think, and take shape.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="#robotics">View Projects &darr;</a>
        <a class="btn btn-ghost" href="https://github.com/moises-robotics" target="_blank" rel="noopener">GitHub</a>
        <a class="btn btn-ghost" href="https://www.linkedin.com/in/moises-balbuena" target="_blank" rel="noopener">LinkedIn</a>
      </div>
      <div class="scroll-cue">&#8964; scroll</div>
    </div>
  </header>

  <!-- ============================================================
       HOW TO ADD A PROJECT CARD
       Copy one <a class="card"> block below into the right section,
       point href at your new page in projects/, swap the img src for
       your photo in assets/, and update both the alt and the title.
       ============================================================ -->

  <section class="shelf" id="robotics">
    <div class="container">
      <div class="section-label">01 &mdash; Robotics</div>
      <div class="row-wrap">
        <button class="arrow left" aria-label="Scroll left">&larr;</button>
        <div class="card-row">
          <a class="card" href="projects/robotics-1.html">
            <img src="assets/placeholder.svg" alt="Robotics Project 1">
            <span class="card-title">Robotics Project 1</span>
          </a>
          <a class="card" href="projects/robotics-2.html">
            <img src="assets/placeholder.svg" alt="Robotics Project 2">
            <span class="card-title">Robotics Project 2</span>
          </a>
          <a class="card" href="projects/robotics-3.html">
            <img src="assets/placeholder.svg" alt="Robotics Project 3">
            <span class="card-title">Robotics Project 3</span>
          </a>
        </div>
        <button class="arrow right" aria-label="Scroll right">&rarr;</button>
      </div>
    </div>
  </section>

  <section class="shelf" id="ai">
    <div class="container">
      <div class="section-label">02 &mdash; AI</div>
      <div class="row-wrap">
        <button class="arrow left" aria-label="Scroll left">&larr;</button>
        <div class="card-row">
          <a class="card" href="projects/ai-1.html">
            <img src="assets/placeholder.svg" alt="AI Project 1">
            <span class="card-title">AI Project 1</span>
          </a>
          <a class="card" href="projects/ai-2.html">
            <img src="assets/placeholder.svg" alt="AI Project 2">
            <span class="card-title">AI Project 2</span>
          </a>
          <a class="card" href="projects/ai-3.html">
            <img src="assets/placeholder.svg" alt="AI Project 3">
            <span class="card-title">AI Project 3</span>
          </a>
        </div>
        <button class="arrow right" aria-label="Scroll right">&rarr;</button>
      </div>
    </div>
  </section>

  <section class="shelf" id="printing">
    <div class="container">
      <div class="section-label">03 &mdash; 3D Printing</div>
      <div class="row-wrap">
        <button class="arrow left" aria-label="Scroll left">&larr;</button>
        <div class="card-row">
          <a class="card" href="projects/printing-1.html">
            <img src="assets/placeholder.svg" alt="3D Printing Project 1">
            <span class="card-title">3D Printing Project 1</span>
          </a>
          <a class="card" href="projects/printing-2.html">
            <img src="assets/placeholder.svg" alt="3D Printing Project 2">
            <span class="card-title">3D Printing Project 2</span>
          </a>
          <a class="card" href="projects/printing-3.html">
            <img src="assets/placeholder.svg" alt="3D Printing Project 3">
            <span class="card-title">3D Printing Project 3</span>
          </a>
        </div>
        <button class="arrow right" aria-label="Scroll right">&rarr;</button>
      </div>
    </div>
  </section>

  <section class="shelf" id="beyond">
    <div class="container">
      <div class="section-label">Beyond the Lab</div>
      <div class="row-wrap">
        <div class="card-row">
          <a class="card small" href="beyond/running.html">
            <img src="assets/placeholder.svg" alt="Running">
            <span class="card-title">&#127939; Running</span>
          </a>
          <a class="card small" href="beyond/reading.html">
            <img src="assets/placeholder.svg" alt="Reading">
            <span class="card-title">&#128218; Reading</span>
          </a>
          <a class="card small" href="beyond/hiking.html">
            <img src="assets/placeholder.svg" alt="Hiking">
            <span class="card-title">&#9968; Hiking</span>
          </a>
        </div>
      </div>
    </div>
  </section>

  <footer>
    <div class="container footer-line">
      <a href="mailto:mcmbalbuena@addu.edu.ph">mcmbalbuena@addu.edu.ph</a>
      <span>Davao City, Philippines</span>
      <a href="https://github.com/moises-robotics" target="_blank" rel="noopener">GitHub</a>
      <a href="https://www.linkedin.com/in/moises-balbuena" target="_blank" rel="noopener">LinkedIn</a>
    </div>
  </footer>

  <script src="js/main.js"></script>
</body>
</html>
```

- [ ] **Step 3: Verify in browser**

Run: `Start-Process .\index.html`
Check: dark warm background; serif name; amber kicker; "View Projects ↓" smooth-scrolls to the Robotics section; GitHub/LinkedIn open in new tabs; four card rows render with placeholder images and title overlays; arrow buttons scroll the rows; footer shows email/location/links and **no phone number**. Also narrow the window to ~380px (or DevTools device mode): card rows scroll horizontally by touch/drag, nothing overflows.

(Card links 404 at this point — the detail pages come in Task 3. That is expected.)

- [ ] **Step 4: Commit**

```powershell
git add index.html js/
git commit -m "feat: add landing page with hero, project shelves, hobbies, footer"
```

---

### Task 3: Detail-page template and all 12 subpages

**Files:**
- Create: `projects/_template.html`
- Create: `projects/robotics-1.html`, `projects/robotics-2.html`, `projects/robotics-3.html`
- Create: `projects/ai-1.html`, `projects/ai-2.html`, `projects/ai-3.html`
- Create: `projects/printing-1.html`, `projects/printing-2.html`, `projects/printing-3.html`
- Create: `beyond/running.html`, `beyond/reading.html`, `beyond/hiking.html`

- [ ] **Step 1: Create `projects/_template.html`** with exactly this content. The `{{TOKENS}}` are deliberate — this file is the master copy Moises duplicates for each new project; it is never linked from the site.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{{TITLE}} — Moises Balbuena</title>
  <link rel="stylesheet" href="../css/style.css">
</head>
<body>
  <!-- ============================================================
       HOW TO USE THIS TEMPLATE
       1. Copy this file to projects/<your-slug>.html
       2. Replace every {{TOKEN}}:
          {{TITLE}}    project name
          {{CATEGORY}} Robotics | AI | 3D Printing | Beyond the Lab
          {{ANCHOR}}   robotics | ai | printing | beyond  (back-link target)
          {{TAGS}}     <span class="tag">C++</span> ... (delete the div for hobby pages)
          {{IMAGE}}    ../assets/<your-photo> (placeholder.svg until you have one)
       3. Write the Overview / Build / Results sections.
       4. Add a card for it in index.html (see comment there).
       ============================================================ -->
  <div class="container">
    <nav class="topbar">
      <a href="../index.html#{{ANCHOR}}">&larr; Back to portfolio</a>
      <a href="../index.html">Moises Balbuena</a>
    </nav>
    <article class="detail">
      <div class="section-label">{{CATEGORY}}</div>
      <h1>{{TITLE}}</h1>
      <div class="tags">{{TAGS}}</div>
      <img class="detail-hero" src="{{IMAGE}}" alt="{{TITLE}}">
      <h2>Overview</h2>
      <p>[Placeholder] What this project is, why it was built, and what it does. Replace with real content.</p>
      <h2>Build / How it works</h2>
      <p>[Placeholder] The documentation body: design decisions, photos, wiring, code, iterations. Replace with real content.</p>
      <h2>Results</h2>
      <p>[Placeholder] Outcome, lessons learned, and links (GitHub repo, demo video). Replace with real content.</p>
    </article>
  </div>
</body>
</html>
```

- [ ] **Step 2: Generate the 12 pages from the template.** Run this PowerShell script from the repo root (it instantiates the template per page; hobby pages get no tags and a freeform body note):

```powershell
$pages = @(
  @{ Slug='projects/robotics-1.html'; Title='Robotics Project 1'; Category='Robotics'; Anchor='robotics'; Tags='<span class="tag">placeholder</span>' },
  @{ Slug='projects/robotics-2.html'; Title='Robotics Project 2'; Category='Robotics'; Anchor='robotics'; Tags='<span class="tag">placeholder</span>' },
  @{ Slug='projects/robotics-3.html'; Title='Robotics Project 3'; Category='Robotics'; Anchor='robotics'; Tags='<span class="tag">placeholder</span>' },
  @{ Slug='projects/ai-1.html';       Title='AI Project 1';       Category='AI';          Anchor='ai';       Tags='<span class="tag">placeholder</span>' },
  @{ Slug='projects/ai-2.html';       Title='AI Project 2';       Category='AI';          Anchor='ai';       Tags='<span class="tag">placeholder</span>' },
  @{ Slug='projects/ai-3.html';       Title='AI Project 3';       Category='AI';          Anchor='ai';       Tags='<span class="tag">placeholder</span>' },
  @{ Slug='projects/printing-1.html'; Title='3D Printing Project 1'; Category='3D Printing'; Anchor='printing'; Tags='<span class="tag">placeholder</span>' },
  @{ Slug='projects/printing-2.html'; Title='3D Printing Project 2'; Category='3D Printing'; Anchor='printing'; Tags='<span class="tag">placeholder</span>' },
  @{ Slug='projects/printing-3.html'; Title='3D Printing Project 3'; Category='3D Printing'; Anchor='printing'; Tags='<span class="tag">placeholder</span>' },
  @{ Slug='beyond/running.html'; Title='Running'; Category='Beyond the Lab'; Anchor='beyond'; Tags='' },
  @{ Slug='beyond/reading.html'; Title='Reading'; Category='Beyond the Lab'; Anchor='beyond'; Tags='' },
  @{ Slug='beyond/hiking.html';  Title='Hiking';  Category='Beyond the Lab'; Anchor='beyond'; Tags='' }
)
New-Item -ItemType Directory -Force beyond | Out-Null
$template = Get-Content 'projects/_template.html' -Raw
foreach ($p in $pages) {
  $html = $template
  $html = $html -replace '\{\{TITLE\}\}', $p.Title
  $html = $html -replace '\{\{CATEGORY\}\}', $p.Category
  $html = $html -replace '\{\{ANCHOR\}\}', $p.Anchor
  $html = $html -replace '\{\{TAGS\}\}', $p.Tags
  $html = $html -replace '\{\{IMAGE\}\}', '../assets/placeholder.svg'
  # strip the how-to comment block from generated pages
  $html = $html -replace '(?s)\s*<!-- =+.*?=+ -->', ''
  Set-Content -Path $p.Slug -Value $html -Encoding utf8
}
Write-Output "Generated $($pages.Count) pages"
```

Expected output: `Generated 12 pages`

- [ ] **Step 3: Hobby pages — replace the three project headings with a freeform body.** For each of `beyond/running.html`, `beyond/reading.html`, `beyond/hiking.html`, replace the block from `<h2>Overview</h2>` through the final `</p>` (the three heading/paragraph pairs) with:

```html
      <p>[Placeholder] A few paragraphs about this hobby — why I love it, where it takes me. Replace with real content.</p>
```

Also delete the now-empty `<div class="tags"></div>` line from each of the three hobby pages.

- [ ] **Step 4: Verify in browser**

Run: `Start-Process .\index.html`
Check: every one of the 12 cards opens its page; each detail page shows the right category label and title; "← Back to portfolio" returns to the correct section of the landing page; hobby pages have no tag chips and no Overview/Build/Results headings.

- [ ] **Step 5: Commit**

```powershell
git add projects/ beyond/
git commit -m "feat: add detail-page template and 12 placeholder subpages"
```

---

### Task 4: Link check and README

**Files:**
- Create: `README.md`

- [ ] **Step 1: Run a dead-link check** from the repo root:

```powershell
$errors = @()
$htmlFiles = Get-ChildItem -Recurse -Filter *.html |
  Where-Object { $_.FullName -notmatch '\\(\.superpowers|docs)\\' -and $_.Name -ne '_template.html' }
foreach ($f in $htmlFiles) {
  $content = Get-Content $f.FullName -Raw
  $found = [regex]::Matches($content, '(?:href|src)="([^"]+)"')
  foreach ($m in $found) {
    $t = $m.Groups[1].Value
    if ($t -match '^(https?:|mailto:|#)') { continue }
    $rel = ($t -split '#')[0]
    $p = Join-Path $f.DirectoryName $rel
    if (-not (Test-Path $p)) { $errors += "$($f.Name) -> $t" }
  }
}
if ($errors) { $errors } else { Write-Output "All internal links OK" }
```

Expected output: `All internal links OK`. If any line is printed, fix that link before continuing. (`projects/_template.html` is skipped — its `{{TOKENS}}` are intentional and it is never linked from the site.)

- [ ] **Step 2: Create `README.md`** with exactly this content:

```markdown
# moises-robotics.github.io

Personal portfolio of Moises Clint Balbuena — Robotics · AI · 3D Printing.
Live at https://moises-robotics.github.io

Plain HTML/CSS/JS, no build step. Design spec and plan in `docs/superpowers/`.

## Adding a project
1. Copy `projects/_template.html` to `projects/<slug>.html` and fill in the `{{TOKENS}}` (instructions inside the file).
2. Put photos in `assets/`.
3. Add a card block to the matching section in `index.html` (instructions in a comment there).
```

- [ ] **Step 3: Commit**

```powershell
git add README.md
git commit -m "docs: add README with project-adding instructions"
```

---

### Task 5: Publish to GitHub Pages

**Files:** none (git/GitHub operations only)

- [ ] **Step 1: Create the GitHub repo (user action).** Ask Moises to do this in the browser (no `gh` CLI installed):
  1. Go to https://github.com/new (logged in as `moises-robotics`)
  2. Repository name: **moises-robotics.github.io** (must match exactly)
  3. Public. Do **not** initialize with a README, .gitignore, or license.
  4. Click "Create repository".

- [ ] **Step 2: Push**

```powershell
git remote add origin https://github.com/moises-robotics/moises-robotics.github.io.git
git push -u origin main
```

Expected: push succeeds; GitHub may prompt for browser-based authentication on first push (Git Credential Manager).

- [ ] **Step 3: Verify deployment.** GitHub Pages auto-builds user sites from `main`. Wait 1–3 minutes, then open https://moises-robotics.github.io and check:
  - landing page renders with the dark theme (CSS loaded — not unstyled HTML)
  - placeholder images load
  - clicking a project card opens its page on the live site
  - check on a phone if handy: rows swipe horizontally

If the URL 404s after 5 minutes: repo Settings → Pages → confirm Source is "Deploy from a branch", branch `main`, folder `/ (root)`.

- [ ] **Step 4: Final commit of any fixes** (only if Step 3 surfaced problems):

```powershell
git add -A
git commit -m "fix: post-deploy corrections"
git push
```

---

## Spec-coverage checklist (self-review)

- Hero: name, role line, short intro, View Projects (anchor scroll), GitHub, LinkedIn — Task 2 ✓
- Three sections (Robotics/AI/3D Printing), horizontal scrollable rows, image cards with text overlay — Tasks 1–2 ✓
- Cards link to detail pages; 3 placeholders per section — Tasks 2–3 ✓
- Beyond the Lab as clickable cards with own pages — Tasks 2–3 ✓
- Footer with email + city, no phone/street address — Task 2 ✓
- Shared template + documented add-a-project workflow — Tasks 3–4 ✓
- Dark warm-editorial theme via CSS variables — Task 1 ✓
- Publish as user site, verify live — Task 5 ✓
```
