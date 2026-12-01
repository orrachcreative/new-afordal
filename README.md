# Afordal — AI Agent Home Search Experience

Prototypes for Afordal's AI-agent home search, moved from Claude Design to code.

```
index.html      catalog of all 61 pages (flows, pages, components & specs, static states)
project/        the Claude Design export, kept intact so every page keeps working
design-system/  Afordal Design System: tokens, Poppins fonts, logos, brand guide
```

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000/ and pick a page from the catalog. Pages need an internet connection for fonts and React (loaded from unpkg / Google Fonts).
