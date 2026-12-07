# MORE Design System — Mutual of Omaha Mortgage

A working reference for rebranding any Afordal prototype (or new page) as **MORE**, the
Mutual of Omaha Mortgage experience. Everything here is taken from three places, checked
December 2026:

| Tag | Source | What it gave us |
|---|---|---|
| **[DS]** | [design.mutualofomaha.com/digital](https://design.mutualofomaha.com/digital/) — all 17 pages plus the toolkit CSS the guide itself loads | The rules: palette, type scale, radii, spacing, components, patterns, logo use |
| **[MO]** | [mutualofomaha.com](https://www.mutualofomaha.com/) — computed styles on 7 page types | How the rules look in production, especially heroes |
| **[MM]** | [mutualmortgage.com](https://www.mutualmortgage.com/) — computed styles | The Mortgage brand specifically: logo, header, hero, CTAs |

Where [DS] and the live sites disagree, this doc says so and says which to follow.

Hero screenshots (1440×900) live in
[`project/_reference/screenshots/mutual-of-omaha/`](project/_reference/screenshots/mutual-of-omaha/).
The reference implementation is
[`project/MORE Consumer Landing Page.dc.html`](project/MORE%20Consumer%20Landing%20Page.dc.html)
plus [`project/more-brand.css`](project/more-brand.css).

> **MORE is a real product name.** mutualmortgage.com shows "the MORE app" (Mutual of Omaha
> Mortgage's customer app). Use "MORE" for the product, "Mutual of Omaha Mortgage" for the
> company. Company NMLS ID: **1025894**.

---

## 1. Rebrand checklist

Use this when you turn an Afordal page into a MORE page.

1. **Copy the page** next to the original in `project/` (pages must stay flat). Name it `MORE <Name>.dc.html`.
2. **Load the brand sheet and font** at the end of `<helmet>`:
   ```html
   <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Source+Sans+3:ital,wght@0,300..900;1,300..900&amp;display=swap">
   <link rel="stylesheet" href="more-brand.css">
   ```
3. **Tokenize hard-coded values** so `more-brand.css` controls them (table in §13). The landing
   page was converted with a script; the mapping is in §13 and can be reused as-is.
4. **Split heading text from dark surfaces.** Afordal uses `#161F40` for both. In MORE,
   heading text is `--more-heading` (#444) and dark surfaces are `--more-navy` (#003A70).
5. **Logos:** the Mortgage logo goes on **white or GrayLightest only** (§2). Move any logo that
   sits on a dark surface onto a white header/footer, or use the corporate reversed symbol.
6. **Gold is never text** (§3). Text on dark is white. Gold is for fills (secondary CTA, stars, pills).
7. **Swap Afordal gradients** (blue→cyan) for the toolkit gradient `#105EA6 → #03A0AD`.
8. **Radii:** 6px small items (buttons, inputs, checkboxes), 8px large items (cards, modals). No pill buttons.
9. **Copy:** Afordal → "Mutual of Omaha Mortgage" or "we". Mortgage is the **lender**, not a
   broker — rewrite disclosures, don't name-swap them. Have compliance review.
10. **Verify** in the browser at 1440 and 375 wide: no white-on-white icons, no gold text, logo
    only on light surfaces.

---

## 2. Logo

### Files in this repo (`project/assets/logos/`)

| File | What it is | Use on |
|---|---|---|
| `moo-mortgage-horizontal-on-light.png` | Official Mutual of Omaha **Mortgage** lockup, BlueDark, 800×168 ([MM] header) | White, GrayLightest (#F7F7F7), Sand |
| `moo-corporate-reversed.svg` | Official **corporate** reversed logo, white ([DS] Assets ZIP) | BlueDark / dark photo — corporate bar only |
| `moo-lion-reversed.svg` | Same official reversed artwork, viewBox cropped to the lion symbol (artwork unmodified) | Small brand mark on dark (loaders) |

### Rules [DS Assets]

- **Never recolor the primary logo to white.** The reversed logo is different artwork: the lion's
  face and outer line are drawn differently. A white-filled primary logo is wrong even if it
  looks close. *(This repo shipped exactly that mistake once and removed it.)*
- Keep the lion's face **lighter than the background**. Never let the face be darker than the
  background, or red/pink/orange.
- Black logo: print or no-color contexts only.
- **There is no reversed Mortgage lockup.** mutualmortgage.com places the Mortgage logo on white
  everywhere (header and footer). So for MORE: header and footer are light; dark areas get no
  Mortgage logo.
- Header logo height: 40px desktop, 30px phone (Mortgage lockup is 4.76:1).

### Header logo pattern [DS Navigation overview]

- A site **with its own name** (e.g. "Mutual Careers") puts the reversed corporate logo in the
  BlueDark corporate bar and the site name in the white Global Header (28px Light 300, Blue).
- A site **without its own name** (mutualofomaha.com, mutualmortgage.com, MORE) puts the primary
  logo in the white Global Header and **drops** the logo from the corporate bar.

---

## 3. Color

### Primary palette [DS]

| Token | Name | Hex | Role |
|---|---|---|---|
| `--more-blue-dark` / `--more-navy` | **BlueDark** | `#003A70` | Corporate blue. Corporate bar, logo, hover state, dark bands |
| `--more-blue` | **Blue** | `#105FA8` | **Call to action** — links, buttons. Never a large flood |
| `--more-teal` | **TealDark** | `#03746E` | Accent. H3 and H5 text, notch-hero box, pills |
| — | **White** | `#FFFFFF` | Default background; "gives focus to content" |

### Supporting palette [DS] — *"not meant to be used within typography"*

| Token | Name | Hex | Role |
|---|---|---|---|
| `--more-sand` | Sand | `#FFFBF2` | Background |
| `--more-gold` | Gold | `#F5B93C` | Secondary CTA fill [MM], stars, pills. **Never text** |
| `--more-gold-dark` | GoldDark | `#F99E01` | [MM] only |

### Grays [DS]

| Token | Name | Hex | Typical use | AA as text on white |
|---|---|---|---|---|
| `--more-ink` | GrayDarkest | `#222222` | Input text, focus outline, table headers | Pass |
| `--more-heading` / `--more-text` | GrayDarker | `#444444` | H1, H2, H4, H6, strong body | Pass |
| `--more-text-muted` | GrayDark | `#5D5D5D` | **Body copy** (default) | Pass |
| `--more-gray` | Gray | `#838383` | Disabled text | Pass only ≥24px |
| `--more-gray-light` | GrayLight | `#BABABA` | Input/checkbox borders, card borders | Fail |
| `--more-border` | GrayLighter | `#E5E5E5` | Dividers, card borders, accordion rules | Fail |
| `--more-bg` | GrayLightest | `#F7F7F7` | Alt section background, footer | Fail |

Text colors that pass AA on White and GrayLightest: BlueDark, Blue, TealDark, GrayDarkest,
GrayDarker, GrayDark (Gray only ≥24px).

### Backgrounds [DS]

Default **White**. To break up content: **GrayLightest** or **Sand**. Rarely: **Blue** or
**TealDark** (e.g. notch-hero boxes). **Don't flood large areas with Blue (#105FA8).**
[MO] does use **BlueDark** for full-width bands (corporate bar, Advice search band), so that's
the dark surface for MORE.

### Toolkit colors not in the published palette [DS toolkit CSS]

| Hex | Where the toolkit uses it | MORE token |
|---|---|---|
| `#105EA6 → #03A0AD` | **Signature gradient** (§8) | `--more-grad-start` / `--more-grad-end` / `--more-gradient` |
| `#03A0AD` | Checked checkbox/radio fill, toggle on, gradient end | `--more-success` |
| `#002B53` | Button `:active` | `--more-blue-active` |
| `#19517F → #0073AD` (135°) | `.Hero-box` dark gradient | `--more-hero-box` |
| `#C12506` / `#FDF4F2` | Error text+border / error field fill; critical message | `--more-error` / `--more-error-bg` |
| `#0579C0` / `#F2F8FE` | Info message border / fill | `--more-info-bg` |
| `#F0F0F0` | Outline/flat button hover fill | — |
| `#DADADA` | Disabled button fill | — |
| `#E9E9E9` | Spot-illustration circle | — |

### Overlays and scrims

- Photo scrim on heroes is **neutral**, not blue:
  [MM] `linear-gradient(to right, rgba(33,33,33,.8) 40%, rgba(230,230,230,.1) 80%)`;
  [MO] home `linear-gradient(90deg, rgba(0,0,0,.7), rgba(0,0,0,.4) 35%, rgba(0,0,0,.1) 60%…)`.
- Modal backdrop [DS]: `rgba(68,68,68,.8)`.

---

## 4. Typography

**Typeface:** Source Sans 3 (formerly Source Sans Pro). Fallback **Helvetica** [DS].
Google Fonts: `family=Source+Sans+3:ital,wght@0,300..900;1,300..900`.

**Weights [DS]:** Light 300 (hero headline / site name only), Regular 400, Semibold 600,
Bold 700 occasionally. The live H1 runs at 800 (see note).

**Units:** base-10 rem (`html{font-size:62.5%}` → 1rem = 10px). Modified 1.25 scale; line
heights and margins sit on a **4px baseline grid**.

**Body defaults [DS toolkit]:** `color:#5D5D5D; letter-spacing:.02em;`
`font-variant-numeric: lining-nums;` antialiased.

### Type scale [DS toolkit CSS, confirmed on MO]

| Style | Mobile (<767) | Desktop (≥767) | Weight | Color | Margin-bottom |
|---|---|---|---|---|---|
| **Hero headline** (`.Hero-headline`) | 32 / 40 | 40 / 48 | **300 Light** | White | 8 |
| **Home hero H1** [MO home] | — | **48 / 52** | **700** | White | — |
| **Mortgage hero H1** [MM] | — | **40 / 48** | **600** | White | — |
| **H1** (page) | 32 / 40 | **40 / 48** | **800** | #444 | 8 |
| **H2** | 24 / 32 | **32 / 40** | 600 | #444 | 16 → 20 |
| **H3** | 20 / 28 | **24 / 32** | 400 | **TealDark #03746E** | 12 → 16 |
| **H4** | 16 / 20 | **20 / 24** | 600 | #444 | 8 |
| **H5** | 14 / 20 | **16 / 24** | 600 | **TealDark** | 8 |
| **H6** | 14 / 20 | 14 / 20 | 600 | #444 | 8 |
| **Intro / lead** [MO] | — | **22 / 36** | **300** | #444 | — |
| **Body** | 16 / 24 | **18 / 28** | 400 | #5D5D5D | — |
| **Card headline** [MO] | — | 20 / 27 | 600 | #444 | 12 |
| **Field label** | 16 / 24 | 16 / 24 | 600 | #5D5D5D | 4 → 6 |
| **Helper / error** | 14 / 18 | 14 / 18 | 400 | #5D5D5D / #C12506 | — |
| **Footer legal** [MO] | — | 12 / 18 | 400 | #444 | — |
| **Footer links** [MO] | — | 15 / 22 | 400 | Blue | — |
| **Caption under CTA** [MM] | — | 14 / 20 *italic* | 400 | White (on photo) | — |
| **Site name** [DS SiteNav] | 18 / 20 | 24 → **28** | **300** | BlueDark/Blue | — |
| **Top nav item** [DS/MM] | — | 16 (981+), **18** (1301+) | 600 | #444 / #5D5D5D | — |
| **Section-nav tab** [MO] | — | 16 / 56 | 600 | #5D5D5D | — |
| **Button** | 16 / 18 | **18 / 20** (981+) | 600 | — | — |
| **Pill** | 12 / 12 | 14 / 14 | 600, ALL CAPS | — | — |

> **Weights note.** [DS] text says "light (h1 only)". In the toolkit, *Light* is used by
> `.Hero-headline` and the site name; the page `h1` is **800** in the toolkit and on every
> [MO] page we measured. Follow the CSS: page H1 800, hero-box headline 300, photo-hero H1 700.

### Writing rules [DS]

- **H1 in Title Case; H2–H6 in sentence case.** One H1 per page. Headings in semantic order.
- Paragraph width **max 675px** (55–85 characters per line; 430–675px on large screens).
- Avoid underlining non-links. Use formatting sparingly. Don't center large text blocks.
- Decorative text (`p` styled as a heading) is OK when a real heading isn't semantically right.
- Avoid changing weights for purely stylistic reasons.

---

## 5. Spacing, layout, breakpoints

- **4px grid.** All spacing in multiples of 4. Utility pattern
  `.u-[bp-][m|p][T|B|L|R|V|H|A][0–25]` where the number × 4px.
- **Container:** `max-width:1600px; margin:0 auto`. `.Container--fluid` = 100%.
- **Grid:** 12 columns; `.Grid-cell` gutters 16px left/right. Sizes `.u-sizeXofN` (any ratio),
  mobile-first `.u-lg-size1of2` etc.
- **Breakpoints [DS]:**

| Name | Prefix | Width |
|---|---|---|
| Default | — | ≤ 535px |
| Small | `-sm` | 536–765 |
| Medium | `-md` | 766–980 |
| Large | `-lg` | 981–1300 |
| X-Large | `-xl` | 1301–1600 |

  Most type steps up at **767px**; buttons and nav at **981px**; nav again at **1301px**.
- **Column layouts [DS Templates]:** single centered (headlines, tables, charts), two equal
  (copy, images, cards), sidebar (wide primary + narrow secondary for cards/widgets), three
  (cards, short related text). All stack full-width on small screens.
- **Space between cards:** min 16px [DS Cards]. **Between buttons:** 8px [DS Buttons].
- **Spot photos:** min 24px surrounding space; max 550px on large screens.
  **Avatars** 8px clearance; **portraits** 16px.

---

## 6. Corners, borders, depth

### Rounded corners [DS]

| Size | Radius | Use on |
|---|---|---|
| Small items | **6px** | Buttons, outlined inputs, selects, checkboxes, inline/global messages, desktop hero box |
| Large items | **8px** | Cards, call-out / feature boxes, modals & overlays |
| [MM] hero photo card | **18px** | Mortgage inset hero only |
| Pills | 11–13px | Status pills |
| Circles | 50% | Radios, avatars, spot-illustration backgrounds |

**Don't round:** photo boxes, data tables, menus and dropdowns.

### Borders [DS toolkit / MO]

| Element | Border |
|---|---|
| Input, select, checkbox, radio | `1px solid #BABABA` → focus `#222` + `1px dotted #222` outline, offset 1px |
| Card (toolkit) | `1px solid #BABABA` |
| Card (MO home, product grids) | `1px solid #E5E5E5` or `#BABABA` |
| Outline button | `1px solid #105FA8` (padding drops 1px to keep height) |
| Accordion panel | `border-top: 2px solid #E5E5E5` |
| Table body | `1px #E5E5E5` sides and row rules |
| Footer | `border-top: 1px solid #E5E5E5` |
| Global header | `border-bottom: 1px solid #E5E5E5` |
| Invalid field | `#C12506` (+ `#FDF4F2` fill) |

### Depth & shadow [DS]

Depth is for **micro-interactions**, to show relationships or what can be touched. Keep
hierarchy obvious without it (screen readers can't see shadows). z-index: use 1, 2, 3… never 9999.

| Use | Shadow |
|---|---|
| Dropdown / submenu / sticky nav | `0 10px 16px 3px hsla(0,0%,62%,.06), 0 6px 6px -2px hsla(0,0%,62%,.21)` |
| Raised panel | `0 2px 12px 0 rgba(0,0,0,.15)` |
| Cards | **none**: cards are bordered, not shadowed |

---

## 7. Signature details

These are what make a page read as Mutual of Omaha at a glance.

1. **The gradient bar** `linear-gradient(90deg, #105EA6 0, #03A0AD)`:
   - **10px** on top of every `.Card` (top radius 7px)
   - **8px** on top of every overlay/modal body
   - **8px** under the `.Hero` (bottom edge)
   - **7px** under an open accordion trigger (animates width 0→100%)
   - **4px** under the active top-nav item and section-nav tab
   - **3px** input focus line on underline inputs
   - **4px** top edge of tables
2. **Teal H3s.** Sub-headings are Regular 400 in TealDark, not bold.
3. **The notched hero** (§11): a box straddling a photo with a torn-paper bottom edge.
4. **Gray icon circles.** Spot illustrations sit in a `#E9E9E9` circle, 100–300px.
5. **Link arrows.** Standalone `.Link` elements get a blue circular chevron icon that slides
   10px right on hover.

---

## 8. Components

### Buttons [DS .Button, confirmed MO/MM]

| | Primary (solid) | Secondary (outline) — *default* | Tertiary (flat) |
|---|---|---|---|
| Fill | `#105FA8` | `#FFFFFF` | `#FFFFFF` |
| Text | `#FFFFFF` | `#105FA8` | `#105FA8` |
| Border | none | `1px solid #105FA8` | none |
| Hover/focus | fill `#003A70` | fill `#F0F0F0`, text+border `#003A70` | fill `#F0F0F0`, text `#003A70` |
| Active | fill `#002B53` | fill `#BABABA`, text+border `#002B53` | same |
| Disabled | fill `#DADADA` | text+border `#DADADA` | text `#DADADA` |

- **Size:** `padding:12px 24px` (outline `11px 23px`), font **16/18 → 18/20 at 981px**,
  weight 600, **radius 6px**, height ≈ **44px**. Transition `background .4s, color .4s`.
- **Mortgage hero CTA [MM]:** taller — `padding:18px 26px 20px`, **68px** high, with a `›` chevron.
- **Gold CTA [MM]:** fill `#F5B93C`, text **#444** (never white), same shape. Use for the
  second-most-important action on the Mortgage brand (e.g. "Tap Into My Equity").
- **Reversed (on dark):** `.Button--white` — white fill, Blue text; outline-white = transparent
  fill, white text + 1px white border, hover fills white with BlueDark text.
- **Full width:** `.Button--full`, max-width 500px. Use full-width on phones and inside cards.
- **Focus:** `outline:1px dotted #222; outline-offset:1px` (white dotted on dark).
- **Text:** Title Case, ~3 words / 20 characters, never wraps to two lines.
- **Groups:** ≤4 buttons, 8px apart, max **one primary** per group. Most important on the
  **right** (inline) / **bottom** (stacked). Right-align in forms on tablet+; stack
  full-width and center on mobile. Tertiary must be paired with another button.
- Buttons are for actions, not navigation (use links).

### Links [DS]

- In copy: Blue, **underlined**. Hover/focus BlueDark.
- Standalone `.Link`: underlined + circular chevron icon (17px, 19px at 767+), slides 10px on hover.
- On dark: `.is-reversed` (white).
- External: `target="_blank" rel="noopener"` plus a visually hidden "opens in new tab"; an exit icon is added automatically.
- Text: Title Case, descriptive. **Never "Click Here" or "Learn More".**

### Form inputs [DS]

- `.Input`: height **40px → 44px at 767**, padding `0 12px → 0 16px`, `1px solid #BABABA`,
  **radius 6px**, focus `border #222` + dotted outline.
- `.Input--underline` (styled input for short/sentence forms): no box, bottom border `#BABABA`,
  20→22px text, floating label (24px Light → 16px), **3px gradient focus line**. Don't mix with
  boxed inputs in one form; not for heavy data entry.
- **Labels** 16/24 semibold `#5D5D5D`, above the field. **Helper text** 14/18 below.
  **Error** 14/18 `#C12506`, below the helper text; field gets `#C12506` border + `#FDF4F2` fill.
- **Disabled:** border `#DCDCDC`, fill `#F7F7F7`, labels `#BABABA`.
- **No placeholder text, no prefilled values** (users miss them).
- **Required/optional:** asterisk + a "* Required field" note under the form, *or* label the
  minority ("(optional)" if most are required, "(required)" if most are optional).

### Select [DS]

44px, `0 12px` padding, 18px text at 767+, custom 16px caret. First option is a placeholder
wrapped in em-dashes ("— Select a loan type —"). Don't preselect. Don't say "None" or "Please
select". Best for 7–15 options.

### Checkbox and radio [DS]

- Box 22px → 24px at 767, `1px #BABABA`; checkbox **radius 6px**, radio 50%.
- Hover border `#5D5D5D`. Checked fill **`#03A0AD`** with white mark.
- Lists: ≤7 options; always a group label (`.Field-groupLabel`); inline only for few, short options.
- Checkbox labels in first person and positive ("I agree to…", not "Don't send me…").
- Radios: one always selected; preselect the safest/most common.

### Toggle [DS]

44×24 track, `1px #5D5D5D`, radius 12px, off `#F7F7F7`, on fills `#03A0AD`; 24px white thumb.
One label describing *what* toggles ("Email Notifications"), never the state, never a question.
On = right + color.

### Cards [DS + MO]

- `.Card`: white, `1px solid #BABABA`, **radius 8px**, padding `40px 32px 24px` → `48px 40px 32px`
  at 981, **10px gradient bar on top**.
- [MO] product cards: `1px #BABABA` or `#E5E5E5`, radius 8, padding `48px 20px 32px`, icon circle on top.
- Must have **title, short description, and a button or link element** (not inline text links).
- One subject per card. Groups: same width and height, CTA in the same spot, ≥16px gaps, use flex.

### Feature box [DS]

Highlights one topic. Optional spot illustration, **required title**, then copy/images/links,
up to 3 columns. Never two side by side, never nested, never most of the page.

### Pills [DS]

Status/category labels, **not interactive**. 12px → 14px semibold, **ALL CAPS**, 1–2 words, no
icons/emoji. Padding `4px 8px`, radius 13px (11px at 767). Solid fills: TealDark, BlueDark,
GrayDarker, Red `#C12506` (white text) or **Gold (#222 text)**. Outline variant: 1px border,
#222 text. Use one category per set.

### Inline messages [DS]

Radius 6px, 1px border, 24px icon at left (`padding-left:56px → 60px`), max ~⅔ viewport.
Types: **Info, Confirmation, Warning, Error.** Full sentences with end punctuation; plain English;
may contain links.

### Global message bar [DS]

Top of page, pushes content down, not sticky, dismissible (and stays dismissed). **Info**
(`#F2F8FE` / `#0579C0`) or **Critical** (`#FDF4F2` / `#C12506`). Only site-wide service
issues, never marketing or validation. One at a time.

### Overlays and dialogs [DS]

- Backdrop `rgba(68,68,68,.8)`. Body white, **radius 8px**, **8px gradient bar on top**, width
  90% (max **800px**), padding `52px 32px 32px` → `64px 56px 56px` at 981.
- Close: "Close" text + X (1.8rem bars, `#838383`, hover BlueDark), top-right. Esc and outside
  click also close. Trap focus. One at a time. Content short enough not to scroll.
- **Dialog** = actionable overlay for urgent decisions only: 1–2 sentences, 2–3 actions
  (positive / negative / neutral).

### Accordion [DS]

Panels separated by `2px #E5E5E5` top rule. Trigger 18/24 → **22/28** at 981, `#444`, blue
chevron at left (`padding-left:52px`), hover BlueDark; **7px gradient bar** grows under the open
trigger. Don't auto-scroll on open. Use only when most users need a few pieces of the content.

### Tables [DS]

`thead` 20px semibold `#222`; cells padding 24px, `#444`, `1px #E5E5E5` row rules; 4px gradient
top edge. Text left, **numbers right**, status/icons center. Empty cell = "N/A" or "–". Zebra
`.Table--striped` (#F7F7F7) only for ≥4 rows. Hover `.Table--hover` (teal 8% tint). Highlighted
column `#F7F7F7`. **No rounded corners**, no decorative elements.

### Loader [DS]

60px spinner (20px inside buttons), stroke **#105FA8** 3.75px (white for `.Loader--reverse`).
Once per page, one component; never covers navigation.

### Pagination [DS]

First / Prev / "Page X of Y" / Next / Last, all always present (disabled at the ends),
centered, max-width 520px. Default 10 items per page.

### Definitions [DS]

Underlined term or "?" opens a definition panel. ≤280 characters, sentence case, plain English;
no images/buttons; links sparingly.

---

## 9. Navigation [DS Patterns + MO/MM]

Stack, top to bottom:

1. **Universal corporate bar:** BlueDark `#003A70`, ~40px. Holds universal links (state
   selector on [MO], "Contact Us: 1-800-24-RATES" on [MM]). Not sticky unless it has frequently
   used links. **Must always be paired with** the Global Header.
2. **Global Header:** **white**, 80–84px, `border-bottom:1px #E5E5E5`. Logo (or site name) at
   left; top-level nav (≤5 items); utilities and one site-wide CTA at right ([MM]: Search, Find a
   Loan Officer, **Apply Now** primary button).
   - Item: 16px (18px at 1301+) semibold `#444`/`#5D5D5D`, line-height 80px, hover fill `#E5E5E5`
     + BlueDark text; **active item: 4px gradient bar** along the bottom.
   - Dropdowns/mega menus **open on click, not hover** (ADA). A parent with children is a label,
     not a page. Use a caret only when the nav mixes pages and menus. Don't mix dropdowns and mega menus.
3. **Section title** (3+ level sites): 22–28px **Light 300** `#444`, optional "| Underwritten by…"
   note in 16px.
4. **Section nav:** tabs 16px semibold `#5D5D5D`, 56px tall, **active = 4px gradient underline**;
   section CTA at right (phone number link + primary button).
5. **Sticky:** the **lowest** nav level sticks on scroll; scrolling up reveals the rest except the
   corporate bar.

Mobile: corporate bar + header collapse into a full-screen white menu (`#F7F7F7` utility strip,
items 22–28px Light, `1px #E5E5E5` dividers). Mega menus: 3–5 columns, groups with non-clickable
labels, optional featured content (desktop only).

---

## 10. Footer [DS Templates + MO]

- Background **GrayLightest `#F7F7F7`**, `border-top:1px solid #E5E5E5`. Content max-width 1600px.
- Links 17/24 Blue. Legal/disclosure 15/21 `#444`.
- **Required:** copyright; links to Privacy Policy, Terms of Use, digital accessibility stance.
- Compliance may require: Aprimo form number; disclosures (inside or outside a toggle).
- Optional: other relevant sites, social icons (Facebook, X, YouTube, LinkedIn).
- [MM] footer adds: NMLS ID, Equal Housing Lender mark, BBB badge, CPRA icon. Primary logo on light.
- Apps: no footer; put legal links in the app menu.

---

## 11. Heroes

Heroes are optional, max **one per page**, always directly under all navigation [DS]. Headlines
are sentence-style, usually the page's only H1; never show both a headline and a page title.

| # | Pattern | Seen on | Spec |
|---|---|---|---|
| A | **Photo hero, left text** | [MO] home — `01-home.png` | Full-bleed photo, transparent header over it with **reversed corporate logo**, black left scrim (.7→.1). H1 **48/52 Bold 700** white; sub 24px white; **white primary + white-outline** buttons. White 8px cards with icon circles overlap the photo's bottom edge. |
| B | **Notched hero** (white box) | [MO] Life, Term Life, Medicare Supp. — `02`, `03`, `05` | Full-width photo (~460px), a **960px box** overlaps its bottom-center. H1 **40/48 ExtraBold 800** `#444` centered; intro **22/36 Light 300** `#444`, ~710px wide. |
| C | **Notched hero, color box** | [MO] Who We Are (TealDark), Employers (TealDark), Annuities (Blue) — `09`, `11`, `07` | Same as B with a **TealDark** or **Blue** box, white H1 and Light intro; **torn-paper bottom edge** on the photo; optional single **white** button. |
| D | **Notched hero, gray box** | [MO] Careers — `10` | GrayLightest box; H1 + Light intro + **outline (left) + primary (right)** pair. |
| E | **Text band** | [MO] Medicare Solutions — `04` | No photo. `#F7F7F7` band, centered H1. |
| F | **Search band** | [MO] Advice — `12` | BlueDark band with search input + white SEARCH button, icon category tabs, BlueDark sub-tabs. |
| G | **Mortgage inset hero** | [MM] home — `13-mortgage-home.png` | Photo **card inset 20px**, **radius 18px**, padding `64px 96px`, scrim `rgba(33,33,33,.8) 40% → transparent 80%`. H1 **40/48 Semibold 600** white, ~520px wide; bold 20px lead-in ("Interested in getting started?"); **68px Blue primary + Gold secondary** buttons with chevrons; 14px italic captions under each; star-rating line. |
| H | **Toolkit `.Hero`** | [DS] template | Gray photo container, `padding 40 → 60/80 → 60/100`; **`.Hero-box`** 440px, min-height 240px, radius 6px, gradient `rgba(25,81,127,.9) → rgba(0,115,173,.9)`, centered **Light 300** headline 40/48; 8px gradient bar under the hero. |

Pattern **G** is the Mortgage brand's own and is the default for MORE landing pages. Patterns
A–F are acceptable when a page needs them. Keep hero text off busy image areas; [DS] prefers
text on a **solid** box (B/C/D/H) for accessibility.

---

## 12. Photography, illustration, icons [DS]

**Photo tone:** natural, personal, warm, optimistic. **Setting:** authentic, journalistic,
unstaged; candid, subjects not looking at the camera; well lit, no filters. **People:**
confident, comfortable, approachable, diverse, the "middle-class backbone of America", families.
Don't use posed/staged, generic/cliché, or filtered images, or images without rights. Don't put
text directly on busy photos or bake text into images. Alt text on meaningful images;
`alt=""` on decorative ones. All images on a page < 1MB combined; serve responsive sizes; lazy-load.

**Spot illustrations:** in a `#E9E9E9` circle, 100–300px on large screens.
**Detailed illustrations:** no background shape, larger, digital only.
**Icons:** single-color line icons in corporate colors, ≤100px, AA contrast, consistent meaning
per site, never decorative. Library: Icon Library (3.1) on the design site. Custom icons and
illustrations come from Marketing.

---

## 13. Implementing MORE in this repo

### Token map (Afordal → MORE)

`more-brand.css` defines these. The landing page was converted by replacing each Afordal value
with the token, so the same map works for any other Afordal page.

| Afordal value | Token | MORE value | Source |
|---|---|---|---|
| `#0063E9` | `--more-blue` | `#105FA8` | DS Blue |
| `#07448C` | `--more-blue-dark` | `#003A70` | DS BlueDark |
| `#1578FF` (gradient start) | `--more-blue-bright` / `--more-grad-start` | `#105EA6` | DS gradient |
| `#00D6FF` (cyan) in gradients | `--more-grad-end` | `#03A0AD` | DS gradient |
| `#00D6FF` (cyan) as text/icons on dark | `--more-accent` | `#FFFFFF` | DS: gold isn't type |
| `#161F40` as **text** | `--more-heading` | `#444444` | DS GrayDarker |
| `#161F40` as **surface** | `--more-navy` | `#003A70` | MO dark band |
| `rgba(22,31,64,…)` scrims/shadows | `--more-navy-rgb` | `33,33,33` | MM scrim |
| `#221E1F` | `--more-ink` | `#222222` | DS |
| `#333333` | `--more-text` | `#444444` | DS |
| `#595657` | `--more-text-muted` | `#5D5D5D` | DS |
| `#BABABA` | `--more-gray-light` | `#BABABA` | DS |
| `#EEEEEE`, `#DDE3EC` | `--more-border`, `--more-border-cool` | `#E5E5E5` | DS |
| `#F8F8F8` | `--more-bg` | `#F7F7F7` | DS |
| `#CEE3FF`, `#E8F1FD` | `--more-blue-tint`, `--more-blue-wash` | `#F2F8FE` | DS info bg |
| `#66C770` | `--more-success` | `#03A0AD` | DS toolkit |
| `#3C8A46` | `--more-success-dark` | `#03746E` | DS TealDark |
| `#FFC01C` | `--more-gold` | `#F5B93C` | DS Gold |
| `#E14664` | `--more-error` | `#C12506` | DS toolkit |
| Poppins | `--more-font-display` | Source Sans 3 | DS |
| Nunito Sans | `--more-font-body` | Source Sans 3 | DS |
| `border-radius:999px` (non-circles) | `--more-radius-pill` | 6px | DS small items |
| 8px | `--more-radius-sm` | 6px | DS |
| 10–11px | `--more-radius-md` | 6px | DS |
| 12–16px | `--more-radius-lg` | 8px | DS large items |
| 20–24px | `--more-radius-xl` | 8px | DS modals |
| Button `font-size` (13–16px) | `--more-btn-size` | 16px; **18px at ≥981px** | DS `.Button` |

Buttons don't share a class, so each button's inline `font-size` points at `--more-btn-size`
(HTML `style=`, JS style strings, and `fontSize:'var(--more-btn-size)'` in `h()` calls). Chips,
choice pills and form fields keep their own sizes; they aren't buttons.

Gotchas when converting:
- Afordal's `#161F40` is used for both heading text and dark surfaces. Convert `color:` uses to
  `--more-heading`, leave `background:` uses as `--more-navy`.
- Icons colored with the old cyan accent on **light** backgrounds turn invisible once accent is
  white. Set those to `--more-blue`. Find them by checking each `color:var(--more-accent)`
  element's nearest opaque background.
- 999px radii on **true circles** (equal width/height, dots ≤10px, `inset:0` glows) stay round.
- The Afordal dark-mode rules match browser-serialized `rgb(...)` inline values, so they stop
  working once values become tokens. MORE pages don't support dark mode.

### MORE page structure (reference implementation)

- `.more-corpbar`: BlueDark 40px bar, "Contact Us: 1-800-24-RATES" (from [MM]).
- `.more-header`: white 84px Global Header, primary logo, nav 16/18px semibold `#5D5D5D`,
  "For agents & lenders" Blue, Sign In **outline** button.
- Hero: photo with neutral scrim, H1 48/52 Bold white, white search composer.
- `.m-stickybar`: white sticky bar, 6px input with `#BABABA` border, outline chips.
- `.more-drawer`: white mobile menu.
- `.more-footer`: `#F7F7F7` band, primary logo, 12/18 legal text, 15/22 links, NMLS ID.
- Loader: `moo-lion-reversed.svg` on dark.

### Audit log — MORE Consumer Landing Page (Dec 2026)

| Finding | Rule | Fix |
|---|---|---|
| White-recolored Mortgage logo on dark header, drawer, sticky bar, footer | DS: never reverse the primary logo; no Mortgage reversed exists | Header, sticky bar, drawer → white; footer → #F7F7F7; recolored PNGs deleted |
| White-recolored lion on loader | Same | Official reversed artwork (`moo-lion-reversed.svg`) |
| Gold used as link/icon text on dark | DS: supporting colors aren't for typography | `--more-accent` → white |
| Blue→gold gradients | DS signature gradient | → `#105EA6 → #03A0AD` |
| Headings in BlueDark | DS: H1/H2/H4 `#444`, H3/H5 TealDark | `--more-heading: #444` |
| Navy-tinted photo scrims | MM neutral scrim | `--more-navy-rgb: 33,33,33` |
| Derived error/success colors | DS toolkit values exist | `#C12506`, `#03A0AD` |
| Hero H1 64px | MO home 48/52 Bold; DS mobile 32/40 | 48/52 700; 32/40 under 767px |
| Focus ring 2px solid blue | DS `1px dotted #222` | Matched |
| 12px modal radius | DS: 8px for modals | `--more-radius-xl: 8px` |
| Button text 13–16px | DS `.Button` 16px, 18px at 981+ | All 39 buttons use `--more-btn-size` (16px → 18px at 981px) |
| Swipe-card buttons 12px radius | DS: 6px small items | `--more-radius-pill` |

**Known deviations still on the page** (left on purpose, revisit if it matters):
- Cards keep Afordal's soft shadows and have no 10px gradient top bar. [DS] cards are
  bordered with the gradient bar.
- Section eyebrows ("THE AI SEARCH BAR") are uppercase, letter-spaced labels. MoO doesn't use
  eyebrows; the nearest is an H5 (16px semibold TealDark, sentence case).
- The AI demo panel is a large BlueDark area with its own glow. [MO] uses BlueDark bands, but
  not with glows.
- Pills/chips are 6px; [DS] pills are 11–13px and ALL CAPS.
- Afordal-era copy patterns: CTA casing varies; [DS] wants Title Case buttons and links, sentence-case H2–H6.

---

## 14. Accessibility [DS]

WCAG **AA** target. Use semantic elements (`nav`, `footer`, `section`/`article`), sequential
headings, native controls before ARIA. Menus open on click with Enter/Space; Esc closes overlays.
Trap focus in overlays. `aria-haspopup` / `aria-expanded` / `aria-labelledby` on nav menus.
Label icon-only buttons (`aria-label`). Form fields: label `for`/`id`, `aria-describedby` →
`.Field-detail`, `aria-invalid`, `aria-required`. Don't rely on depth or color alone.
Checkers the guide recommends: WAVE, Tota11y, AChecker, WebAIM Contrast Checker.

## 15. Design principles [DS]

1. **Walk in the user's shoes.** Design for the problem and for people; decide from research.
2. **Nail the basics.** Clean, clear paths, complex made simple.
3. **Sweat the details.** Frictionless, reversible, delightful even when mundane.
4. **Stay true to the brand.** Honest and transparent, consistent, supportive without overwhelming.
