# Afordal Design System — Agent Skill

**Project:** Afordal design system & component library (powered by HomeASAP).
**Brand surfaces:** marketing site (afordal.com), Nurture/Buyer app (My Home, Finance Options, calculators), and Leads Dashboard (Agent / Loan Officer).

## When to invoke

Load this skill any time the user wants to design, mock, iterate on, or extend a surface that belongs to Afordal or HomeASAP — from a single CTA to a full screen. Also invoke for brand audits, handoff packages, or brand-voice copy reviews.

## How to work in this project

1. **Start by reading `README.md`.** It is the authoritative overview — content fundamentals, visual foundations, iconography, index.
2. **Import tokens, don't reinvent them.** Every new HTML file should link `colors_and_type.css` (one directory up for `ui_kits/*/index.html`, adjust relative paths otherwise). The CSS variables cover every color, font family, font size, spacing step, radius, and shadow in the brand.
3. **Look at `preview/` before designing.** The cards there show exactly how colors, type, spacing, shadows, logos, buttons, cards, and nav look when used correctly. Mirror those patterns.
4. **Reuse `ui_kits/` as starting points.** Three production-fidelity recreations already exist:
   - `ui_kits/marketing/` — hero, pillars, CTA band, footer
   - `ui_kits/nurture/` — side nav, stat cards, finance-options list, equity chart
   - `ui_kits/leads_dashboard/` — dark navy nav, leads table with chips
   Copy these when spinning up new flows; never start from a blank page.
5. **Icons = Material Symbols Rounded.** Pull via `<link rel="stylesheet" href="https://fonts.googleapis.com/icon?family=Material+Symbols+Rounded">` and use `<span class="material-symbols-rounded">name</span>`. Names referenced in Figma: `keyboard_arrow_down`, `search`, `calculate`, `handshake`, `trending_up`, `paid`, `verified`, `smart_toy` (AI), etc.
6. **Logos.** Use SVGs from `assets/logos/` — horizontal (`afordal-horizontal-v1.svg`), vertical, logomark, AI-widget variant. Dark backgrounds get the white variant; light backgrounds get navy.

## Brand cheatsheet

- **Brand blue** `#0063E9` (tokens: `--af-brand-1`) — CTAs, links, active
- **Cyan** `#00D6FF` (`--af-brand-2`) — gradient endpoint, highlight; **never a solid CTA**
- **Navy anchor** `#161F40` / `#07448C` (`--af-navy-plus-plus`, `--af-navy-plus`) — dark surfaces, logomarks, hover
- **Signature gradient** `--af-gradient-brand` — hero bars, splash, feature cards
- **Typefaces:** Poppins (display/headings/buttons, `--font-display`), Nunito Sans (body/data, `--font-body`)
- **Radii:** 4 / 8 / 12 / 16 / 24 / 999; cards=16, inputs&buttons=12, pills=999
- **Shadows:** `xs` list items, `sm` cards, `md` popovers, `lg` modals, `brand` blue glow on hero CTAs
- **Spacing scale:** 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96
- **Easing:** `cubic-bezier(.2,.6,.2,1)` 200ms default
- **Desktop cap:** 1440px (hero 1600). Mobile side-padding 16, desktop 64.

## Voice and copy

- Second person ("your home", "your payment"), confident and guide-like.
- Title Case for page titles and primary CTAs; sentence case for body.
- Always pair mortgage jargon (LTV, DTI, APR, PITI) with a plain-English explainer on first appearance.
- No emoji in product UI. No hard-credit-pull scare copy.
- Signature phrasing: "Search For Homes", "Get Pre-Qualified", "My Home", "My Equity", "Lower My Monthly Payment", "Pay Off My Home Faster", "Cash-Out Refinance".

## Do / Don't

**Do**
- Build hi-fi — this brand is detail-sensitive; always real data, real typography, real icons.
- Use the brand gradient sparingly (hero, one band per page max).
- Use the `--shadow-brand` glow only on primary hero CTAs and featured cards.
- Compose layouts off the 4px grid.

**Don't**
- Don't invent new colors; extend via neutrals if necessary.
- Don't mix Material Symbols with another icon set in the same design.
- Don't use cyan (`#00D6FF`) as a solid CTA background — contrast fails and it's reserved for the gradient.
- Don't add emoji, drop shadows on text, or dashed borders.
- Don't use stock sans-serifs (Inter, Roboto, system-ui) — Poppins + Nunito Sans only.

## Deliverables this project can produce

- Single-screen HTML mockups (desktop or mobile)
- Multi-screen flows (use `design_canvas.jsx` starter or separate HTML files linked together)
- Interactive prototypes (React + Babel with tokens imported)
- Marketing comps (hero, feature sections, CTA bands)
- Brand cards / style-guide exports (see `preview/`)

## Missing / caveats

- Some finance-option calculators and tool-tip modals exist in Figma but are not yet materialized as kit components — build them fresh from tokens.
- Leads Dashboard has deeper sub-views (lead detail, agent profile editor, social-media ads) still to be built; use the existing dashboard as a scaffold.
- Mobile Nurture variants exist in Figma (`/Mobile---Nurture---03.19.2025`) but not yet in `ui_kits/`; wrap the same components in `ios_frame.jsx` / `android_frame.jsx` when needed.
