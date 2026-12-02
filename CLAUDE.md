# Afordal — AI Agent Home Search Experience

Design prototypes for Afordal's AI-agent home search, migrated from Claude Design (Nov 2026).
Static HTML/JS, no build step. Product notes for the prototypes themselves are in
`project/CLAUDE.md` (HOMAi naming, Jordan Reyes demo account, mobile doc sync rules) — read it
before editing anything in `project/`.

## Layout
- `index.html` — catalog of every page, grouped Flows / Pages / Components & Specs / Static States.
  When you add, rename, or retire a page in `project/`, update the `SECTIONS` array here.
- `project/` — the Claude Design export. **All pages must stay flat in `project/`**: the runtime
  (`support.js`, `COMPONENT_DIR = "."`) loads `<dc-import name="X">` from `./X.dc.html` next to
  the page, so Pro Workspace, the journeys and Anonymous Onboarding break if split up.
  - `_old-*.dc.html` — superseded versions (the Program Map's "archive" tier). When retiring a
    page, rename it `_old-…` and update its `"file"` in `program-map-data.json`, any `src:`
    strings (Device Preview, Figma Export Board), and `index.html`.
  - `_reference/` — files no page loads: `uploads/` (incl. the AI Home Search Vision doc),
    `screenshots/`, `scraps/`, unused background/stock `images/`, `bj-mobile-data.json`.
  - Known gap from the export: the 6 brokerage logos on Afordal for Pros (Redfin, Sotheby's,
    Keller Williams, Century 21, Exit, Watson) were never exported.
  - `*.dc.html` — live prototype pages. They run on Claude Design's runtime `support.js`
    (`<x-dc>` / `<helmet>` markup, `{{ }}` bindings); edit them as plain HTML/JS.
  - `export-*.html`, `figma/` — frozen single-state snapshots made for Figma import.
  - `_ds/afordal-design-system-…/` — the design-system copy the pages actually load
    (`colors_and_type.css`, `_ds_bundle.js`).
  - Shared scripts: `support.js`, `home-ai.js` (HOMAi face), `ai-brain.js`, `search-map.js`,
    `neighborhood-map.js`, `onboarding-data.js`, `workspace-dark.{js,css}`, `ios-frame.jsx`,
    `browser-window.jsx`. Data: `bj-mobile-data.json`, `program-map-data.json`.
  - `uploads/`, `screenshots/`, `scraps/` — reference images and working captures.
- `MORE_Design_System.md` — Mutual of Omaha Mortgage ("MORE") brand spec and rebrand checklist.
  Read it before making any MORE page; `project/more-brand.css` is the implementation.
- `design-system/` — newer Afordal Design System pulled from the claude.ai Design System artifact
  (tokens.css/json, Poppins fonts, logos, brand README). Reference and source of truth for tokens;
  if tokens change, mirror them into `project/_ds/…/colors_and_type.css`.

## Conventions
- Use design tokens (`var(--…)`), not hard-coded brand hex values, in new work.
- Copy voice: second person, Title Case CTAs, no emoji in product UI, `$432,000` money format.
- Preview: run `python3 -m http.server 8000` at the repo root and open http://localhost:8000/.
  Pages must be served over http (not file://); `support.js` pulls libraries from unpkg.com.
