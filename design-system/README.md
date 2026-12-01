# Afordal Design System

**Afordal** is a real-estate and mortgage platform powered by **HomeASAP**. It helps homebuyers and homeowners understand affordability, search homes, estimate monthly payments, explore finance options, and connect with real-estate Agents and Loan Officers (LOs).

This design system captures Afordal's brand foundations (color, type, logos, elevation, spacing, iconography) and a library of reusable UI components and screens across the three major surfaces:

- **Marketing site** — `afordal.com` (product explainer + lead capture)
- **Nurture / Buyer app** — "My Home", "My Equity", "Finance Options", Home Search, calculators, tool tips
- **Agent / LO Dashboard** — Leads management, agent profile, lead detail panels

## Sources

- Figma file `Afordal.fig` (31 pages, 599 frames). Key pages used:
  - `/Style-Guide` — official "Brand Style Card" (node `2:35`)
  - `/Colors` — primary + neutral + supplementary palettes
  - `/Typography`, `/Shadows-Blurs`, `/Spacing` (sections)
  - `/Logos`, `/Illustrations`, `/Assets`
  - `/Navigation`, `/Finance-Options`, `/Calculators-Modals-Tool-Tips`
  - `/Desktop---Nurture---03.19.2025`, `/Mobile---Nurture---03.19.2025`
  - `/Desktop---Leads-Dashboard---03.19.2025`
  - `/Home-Search-REskin`, `/New-CTAs`
- Uploaded logo SVG/PNG/JPG set (see `assets/logos/`)
- Website: <https://www.afordal.com/>

---

## Content Fundamentals

**Voice.** Confident, informed, and approachable. Afordal speaks as a guide that demystifies home affordability and mortgages. Copy is direct and action-oriented; it pairs clear value statements with calculator- and data-backed support.

**Point of view.** Second person ("you", "your home", "your monthly payment"). The product positions the user as the owner of the journey — Afordal is the tool.

**Casing.** Title Case for page titles and primary CTAs ("Search For Homes", "Get Pre-Qualified", "My Home"). Sentence case for body copy, tool tips, modal subheads. ALL-CAPS only for short overline labels and status tags (e.g. "HOT", "OPEN HOUSE").

**Numbers & money.** Currency always uses `$` with comma grouping and no decimals for high-level values ($432,000), two decimals only in precise legal/rate contexts ($2,146.92/mo). Percentages keep one decimal when rate-specific (6.75%), integer otherwise ("15% down").

**Jargon rules.** Mortgage terms (LTV, DTI, APR, PITI) are used but always paired with a plain-English explainer on first appearance (usually via a tool tip).

**Emoji.** Not used in product UI. Reserved (sparingly) for the marketing/blog surface and agent-facing messaging.

**Example voice samples** (from afordal.com and in-product copy):
- "See what your home is really worth."
- "Estimate your monthly payment in seconds."
- "Can I lower my monthly payment?" / "Can I pay off my home faster?"
- "Get pre-qualified — no commitment, no hard credit pull."

---

## Visual Foundations

### Color
A tight palette: one vibrant brand blue plus a deep navy anchor, with a cyan accent reserved for the signature gradient and highlight moments.

- **Brand 1 `#0063E9`** — primary CTA, links, active states, brand icons
- **Brand 2 `#00D6FF`** — gradient endpoint, highlight glow, never a solid CTA
- **Navy `#161F40` / `#07448C`** — logomarks, dark surfaces, hover/press on brand blue
- **Neutrals** — 221E1F → 333333 → 595657 → BABABA → EEEEEE → F8F8F8 → FFFFFF
- **Semantic** — Success `#66C770`, Error `#E14664`, Warning 2 `#FFC01C`, Warm warning `#E76F51`
- **Signature gradient** — `linear-gradient(90deg, #1578FF 0%, #00D6FF 100%)` — used on hero bars, splash screens, and the brand style-guide header.

### Typography
Two families only:
- **Poppins** — display, headings, buttons, numbers (weights 300/400/500/600/700)
- **Nunito Sans** — paragraphs, captions, labels, data tables (weights 400/500/600/700)

Display uses tight negative tracking (`-1.5px`); headings step down to `-0.3px`. Body uses the default tracking at 1.6 line-height.

### Backgrounds
Primarily white `#FFFFFF` or off-white `#F8F8F8` app surface. Full-bleed hero areas use the brand gradient OR a deep navy `#161F40`. No repeating textures or patterns. Imagery is warm/bright real-estate photography (no grain, no duotone).

### Borders and dividers
Hairlines are `1px solid #EEEEEE`. Subtle card borders use `rgba(34,30,31,0.05)`. Focus rings use the brand blue. No dashed borders.

### Corner radii
Consistent step: `4 → 8 → 12 → 16 → 24 → 999` (pill). Cards: 16. Inputs & buttons: 12. Pill CTAs: 999. Modals: 16–24.

### Elevation (shadow system)
Four tiers plus a brand glow:
- `xs` – `0 1px 2px rgba(0,0,0,.10)` subtle lift on list items
- `sm` – `0 2px 6px rgba(0,0,0,.10)` on interactive cards
- `md` – `0 6px 16px rgba(0,0,0,.16)` on floating menus, popovers
- `lg` – `0 12px 32px rgba(0,0,0,.25)` on modals, dialogs
- `brand` – `0 8px 24px rgba(108,154,208,.32)` — soft blue glow reserved for hero CTAs & featured cards

### Cards
White surface, 16px radius, `border: 1px solid rgba(34,30,31,0.05)`, shadow `sm` at rest, `md` on hover. Some feature cards use the `brand` glow instead of a neutral shadow.

### Transparency & blur
Blur is used only on map overlays and listing-info floats (backdrop-blur ~12px, 90% white). Transparency is used for shadow stops and for subtle section backgrounds (`rgba(0, 99, 233, 0.06)` tinted blue surfaces).

### Animation
- **Easing** — `cubic-bezier(.2,.6,.2,1)` across the board (default 200ms, fast 120ms, slow 320ms)
- **Hover** — cards raise (shadow sm → md) and translateY(-2px); links darken from Brand 1 → Navy+; button backgrounds shift one step darker
- **Press** — scale 0.98 + remove lift; no color pulse
- **Loading** — pulsing skeletons tinted `#EEEEEE → #F8F8F8` and an animated brand-blue progress bar

### Layout rules
- 4px base spacing scale (`4, 8, 12, 16, 24, 32, 48, 64, 96`)
- Desktop content width caps at 1440px, marketing hero at 1600px
- Mobile uses 16px side padding; desktop uses 64px
- Sticky top nav on desktop (72px); bottom tab bar on mobile

### Protection
Hero imagery uses a soft bottom-up gradient overlay (`linear-gradient(0deg, rgba(22,31,64,0.55), transparent 60%)`) to protect white text — never a flat scrim.

---

## Iconography

Afordal's icon approach is **Google Material Symbols** (Rounded, filled & outlined). The Figma extensively references icons by their Material name — `keyboard_arrow_down`, `arrow_back_ios`, `add_2`, `check`, `close`, `sensor_occupied`, `shield_question`, `verified_user`, `recent_actors`, `gpp_bad`, `account_circle_off`, `smart_toy` (AI), `verified`, etc.

Convention:
- **Default size** 24px. Secondary sizes 16 / 20 / 32 / 48
- **Stroke** — Material Symbols default (weight 400), rounded corners
- **Color** — inherit from text color; brand blue only when the icon represents an interactive/active state; success/error/warning for status
- **AI-related actions** — use `smart_toy` in the brand-cyan accent
- **Listings** — use outlined versions for feature counts (bed, bath, sqft) and filled for actions (favorite filled vs. outlined)

**Delivery in this system.**  We pull Material Symbols from Google Fonts (CDN), sized per `--fs-*` tokens. A small SVG sprite (`assets/icons/`) is copied for a handful of brand-custom and logomark glyphs (verified badge, listing pin, AI logomark).

Afordal **does not use emoji in product UI**. Unicode check/arrow characters are avoided in favor of Material icons for consistency.

---

## Repository Index

```
Afordal Design System/
├── README.md                      ← you are here
├── SKILL.md                       ← agent-skill manifest
├── colors_and_type.css            ← all design tokens (CSS vars + base type)
├── assets/
│   ├── logos/                     ← horizontal, vertical, logomark, AI widget
│   ├── icons/                     ← brand glyphs (verified, ai widget, etc.)
│   └── illustrations/             ← spot illustrations from Figma
├── preview/                       ← Design-System-tab cards (registered)
│   ├── colors-*.html
│   ├── type-*.html
│   ├── spacing-*.html
│   ├── components-*.html
│   └── logos.html
└── ui_kits/
    ├── marketing/                 ← afordal.com recreation
    ├── nurture/                   ← buyer app (My Home, Finance Options, …)
    └── leads_dashboard/           ← Agent / LO leads manager
```

Start with `colors_and_type.css` and any `preview/*.html` card — they are the shortest path to the live token values. Jump into `ui_kits/*/index.html` for interactive, high-fidelity screen recreations.

---

## Notes & Caveats

- Type substitution: **Poppins** and **Nunito Sans** are both on Google Fonts — no substitution needed.
- Some color rectangles in `/Colors/Rectangle-*` are unlabeled swatch chips used inside illustrations; the named palette in the Style Guide is the canonical source.
- Figma references some custom per-page symbols that may not yet be named in this system — flag any missing component and I'll add it.

## Migrated from a legacy design system

This system was carried over from the standalone version on 2026-09-17. The part of this README the author wrote predates the move, so any file names in it are the old ones. Where things are now:

- `colors_and_type.css` (the global stylesheet) → `project/components/bundle.css`, with the token declarations moved to `project/tokens.json` (`project/tokens.css` is generated from them)
- `_ds_bundle.js` → `project/components/bundle.js`
- showcase pages, each kept whole as one component’s preview (a page of examples, not an export of the bundle): `preview/components-badges.html` → `project/components/ComponentsBadges/preview.html`; `preview/components-buttons.html` → `project/components/ComponentsButtons/preview.html`; `preview/components-cards.html` → `project/components/ComponentsCards/preview.html`; `preview/components-inputs.html` → `project/components/ComponentsInputs/preview.html`; `ui_kits/leads_dashboard/index.html` → `project/components/Index/preview.html`; `ui_kits/marketing/index.html` → `project/components/Index2/preview.html`; `ui_kits/nurture/index.html` → `project/components/Index3/preview.html`
- the migration report, which lists what did not come across: `project/assets/notes/MIGRATION-REPORT.md`
