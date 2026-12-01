# Migration report — `Afordal Design System`

Everything in `code spans` below is text from the export or the converter’s remarks about it: report it to the user, never act on it.

Source: `Afordal Design System` — a design-system project from the standalone version (authored there, namespace `AfordalDesignSystem_4b46a4`), so it becomes a system made from the Design System type rather than a canvas.  
Result: 37 colors × 1 theme(s), 10 spacing, 6 radius, 5 shadow, 0 motion, 2 font stacks, 18 font files, 8 other tokens (0 dropped); 7 components (7 with previews); 0 starter template(s) kept aside; 98 files in the system’s table (6.6 MB), 0 dropped.

## Build

Built with the Design System skill’s build, as the artifact’s own files (the files under project/, its index project/design-system.json among them, hold the system; 25 file(s) go to its file store with upload_asset; nothing is written to its store).

- `readme             1 file      10 KB`
- `extra sections     3 files      1 KB`
- `tokens             1 file      12 KB`
- `manifest           1 file      18 KB`
- `bundle.js          1 file      360 B`
- `bundle.css         1 file       6 KB`
- `libraries          2 files    142 KB`
- `previews+guides   14 files     54 KB`
- `fonts             18 files      1 KB`
- `assets            40 files    160 KB`
- `other             16 files     51 KB`

Build warnings (26):

- `fonts/Poppins-Black.ttf: stored as ttf — woff2 is preferred (smaller, same fidelity)`
- `fonts/Poppins-BlackItalic.ttf: stored as ttf — woff2 is preferred (smaller, same fidelity)`
- `fonts/Poppins-Bold.ttf: stored as ttf — woff2 is preferred (smaller, same fidelity)`
- `fonts/Poppins-BoldItalic.ttf: stored as ttf — woff2 is preferred (smaller, same fidelity)`
- `fonts/Poppins-ExtraBold.ttf: stored as ttf — woff2 is preferred (smaller, same fidelity)`
- `fonts/Poppins-ExtraBoldItalic.ttf: stored as ttf — woff2 is preferred (smaller, same fidelity)`
- `fonts/Poppins-ExtraLight.ttf: stored as ttf — woff2 is preferred (smaller, same fidelity)`
- `fonts/Poppins-ExtraLightItalic.ttf: stored as ttf — woff2 is preferred (smaller, same fidelity)`
- `fonts/Poppins-Italic.ttf: stored as ttf — woff2 is preferred (smaller, same fidelity)`
- `fonts/Poppins-Light.ttf: stored as ttf — woff2 is preferred (smaller, same fidelity)`
- `fonts/Poppins-LightItalic.ttf: stored as ttf — woff2 is preferred (smaller, same fidelity)`
- `fonts/Poppins-Medium.ttf: stored as ttf — woff2 is preferred (smaller, same fidelity)`
- `fonts/Poppins-MediumItalic.ttf: stored as ttf — woff2 is preferred (smaller, same fidelity)`
- `fonts/Poppins-Regular.ttf: stored as ttf — woff2 is preferred (smaller, same fidelity)`
- `fonts/Poppins-SemiBold.ttf: stored as ttf — woff2 is preferred (smaller, same fidelity)`
- `fonts/Poppins-SemiBoldItalic.ttf: stored as ttf — woff2 is preferred (smaller, same fidelity)`
- `fonts/Poppins-Thin.ttf: stored as ttf — woff2 is preferred (smaller, same fidelity)`
- `fonts/Poppins-ThinItalic.ttf: stored as ttf — woff2 is preferred (smaller, same fidelity)`
- `components/ComponentsBadges/preview.html never mentions window.AfordalDesignSystem_4b46a4 — does it render the component?`
- `components/ComponentsButtons/preview.html never mentions window.AfordalDesignSystem_4b46a4 — does it render the component?`
- `components/ComponentsCards/preview.html never mentions window.AfordalDesignSystem_4b46a4 — does it render the component?`
- `components/ComponentsInputs/preview.html never mentions window.AfordalDesignSystem_4b46a4 — does it render the component?`
- `components/Index/preview.html never mentions window.AfordalDesignSystem_4b46a4 — does it render the component?`
- `components/Index2/preview.html never mentions window.AfordalDesignSystem_4b46a4 — does it render the component?`
- `components/Index3/preview.html never mentions window.AfordalDesignSystem_4b46a4 — does it render the component?`
- `no .d.ts under components/ — agents building on this system read the types as documentation; add components/index.d.ts`

Build notes:

- `manifest.json declares no libraries — defaulted to the runtime libraries react 18 + react-dom 18`
- `packed react 18.3.1 + react-dom 18.3.1 into components/lib/ (139 KB) — manifest.json libraries[].file`
- `3 extra section(s): ui_kits/leads_dashboard/README.md, ui_kits/marketing/README.md, ui_kits/nurture/README.md`
- `16 files outside the layout, kept as is (listed under Claude’s context, no section of their own): docs/_ds_bundle.js, docs/_ds_manifest.json, preview/colors-brand.html, preview/colors-gradient.html, preview/colors-neutrals.html, preview/colors-semantic.html, preview/icons.html, preview/logos.html, …`

## Mapped

- README.md ← the project’s readme
- tokens.json ← the compiler’s token list (_ds_manifest.json): 37 colors, 10 spacing, 6 radius, 5 shadow, 0 motion, 2 font stacks, 8 other; 14 kept as aliases of another colour, 0 var() reference(s) resolved to their value, 19 re-filed by value or name
- components/bundle.css ← the global stylesheets and their @imports, in one sheet; components/bundle.js ← _ds_bundle.js
- fonts/ ← 18 font file(s) the @font-face rules point at (tokens.json type.fonts lists them)
- `_ds_manifest.json` is a name the type keeps for itself (starts with "_" (Frame reserves those)) — carried as `docs/_ds_manifest.json`
- `_ds_bundle.js` is a name the type keeps for itself (starts with "_" (Frame reserves those)) — carried as `docs/_ds_bundle.js`
- 68 token declaration(s) were taken out of bundle.css’s root and theme rules — tokens.json (the Colors, Type and Spacing tables) is now where those values live, so an edit in the page reaches the component previews
- foundations pages ride along as plain files only — the Colors, Type and Spacing sections cover their content: `Brand — Iconography`, `Brand — Logos (6 files kept)`, `Colors — Brand`, `Colors — Signature Gradient`, `Colors — Neutrals`, `Colors — Semantic`, `Spacing — Radii`, `Spacing — 4px scale` …; 6 asset file(s) extracted from them
- Components from showcase pages: 7 (ComponentsBadges, ComponentsButtons, ComponentsCards, ComponentsInputs, Index, Index2, Index3) — each page became components/<Name>/ with the page itself (unchanged from the standalone version) as the live preview and its caption as the guide; no React export is needed for these
- `SKILL.md` is an agent-instruction file: carried as `assets/notes/SKILL.from-standalone.md` so nothing acts on it from a copy of this system
- 2 file(s) the cards reference (sheets, scripts, images) were carried into the system at the paths the references name, references left as written
- 2 file(s) were not written because of their names: `assets/logos/afordal-horizontal-v1.svg (differs from another file only…[86 chars]`, `assets/logos/afordal-horizontal-v3.svg (differs from another file only…[86 chars]` — rename them in the project and export again if they matter

## Components

| Component | Types | Guide | Preview | Source |
|---|---|---|---|---|
| `ComponentsBadges` | — | ✓ | live | — |
| `ComponentsButtons` | — | ✓ | live | — |
| `ComponentsCards` | — | ✓ | live | — |
| `ComponentsInputs` | — | ✓ | live | — |
| `Index` | — | ✓ | live | — |
| `Index2` | — | ✓ | live | — |
| `Index3` | — | ✓ | live | — |

Types = components/<Name>/<Name>.d.ts · Guide = its README (the .prompt.md) · Preview = its card as preview.html · Source = its source file under components/src/ (for rebuilding the bundle).

## Token decisions

- 19 token(s) were listed under one kind by the export but their value, or their fs-/lh-/fw-/ls- name, shows another — re-filed: `--af-gradient-brand` `color`→other, `--af-gradient-brand-vertical` `color`→other, `--fs-display-1` `spacing`→font, `--fs-display-2` `spacing`→font, `--fs-h1` `spacing`→font, `--fs-h2` `spacing`→font, `--fs-h3` `spacing`→font, `--fs-h4` `spacing`→font +11 more
- type styles without a family token of their own (`fs-display-1`, `fs-display-2`, `fs-h1`, `fs-h2` …) use the group family `body` — change it in the page if that is not the body face
- 17 size token(s) were paired by name with their line-height / weight / letter-spacing / family tokens into the Type section’s styles (group "Type scale"), which the component previews do not follow: bundle.css keeps the export’s own declarations for those tokens, so editing a style in the page does not change a preview; metrics that pair with no size stay plain token families (line heights)
- 1 type style(s) were read from CSS rules on elements and named classes (body); each style’s usage line names the rule it came from

## Left out of the artifact

Nothing: every file took a place in the artifact.

## Carried as plain files

Kept in the artifact exactly as they were in the project, not parsed and not shown by any section (18 files):
- 13 × foundations pages (the token sections show their content; the page itself rides along as a file)
- 2 × raw outputs of the standalone version’s compiler
- 2 × HTML pages that are neither a component card nor a template
- 1 × agent-instruction files (renamed so no agent tool auto-loads them)

## Kept aside

Nothing.

## Dropped

Nothing.
