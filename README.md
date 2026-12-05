# Technical Modernism — presentation system

A reusable presentation template for **IT-related disciplines**: software
engineering, networking, security, data, architecture, product and adjacent
technical fields.

Built on **reveal.js 6** and **Vite**, with the **Technical Modernism / Signal**
visual language: near-black surfaces, off-white type, a strict 12-column
construction grid and one industrial-orange signal.

The template is intentionally generic. It does not assume an API/CORS lecture.
The same cover, split, grid, table, code, diagram, quote, terminal, blueprint,
poster, metric and status layouts can be reused across disciplines.

## Showcase deck

[`index.html`](index.html) is the single reference deck: a tour of the layout
presets, calculated chrome, components, vertical themes and transitions. It is
also the starting point for a new deck. Copy it, replace the content and add the
new file to the Vite input list in [`vite.config.js`](vite.config.js).

The showcase is intentionally generic. The full markup for every preset and
component is in [`docs/AUTHORING.md`](docs/AUTHORING.md).

## Quick start

```bash
npm install
npm run dev       # http://localhost:8000
npm run build     # static production build in dist/
npm run preview   # preview the production build
npm run check     # lint + formatting + build
```

Requires Node.js 22.12 or newer. A new deck works in `npm run dev` as soon as
the HTML file exists. Add it to the `rollupOptions.input` map in
`vite.config.js` so production builds include it.

## Authoring in one minute

A deck is one HTML file with a JSON config and a slide tree.

```html
<script type="application/json" id="deck-config">
  {
    "id": "deck-01",
    "title": "Technical Presentation",
    "lang": "en",
    "next": {
      "label": "NEXT DECK",
      "url": "https://example.com/next"
    },
    "repo": "https://github.com/example/presentation"
  }
</script>
```

```html
<section class="slide layout-split split-7-5">
  <div class="slide-body">
    <header class="slide-head">
      <h1>API</h1>
      <p class="subtitle">Application Programming Interface</p>
      <span class="stamp">API / JSON</span>
    </header>

    <div>
      <div>…code or primary content…</div>
      <div>
        <p class="definition">…</p>
        <div class="callout">…</div>
        <p class="note">…</p>
      </div>
    </div>
  </div>
</section>
```

The first `h1` is the title source. Do not add rails, status rails, page
numbers, dates or metadata placeholders — the runtime calculates them.

Component root classes are enough. Inner elements are selected by position:
`.timeline > div`, `.rows > div`, `.grid-2 > div`, `.terminal > div:first-child`,
etc. Do not add `timeline-item`, `row-key`, `cell-number`, `state-label` or
similar inner classes.

## Horizontal and vertical themes

- **Horizontal** slides are direct children of `.slides`.
- A **vertical stack** is one `<section>` containing nested
  `<section class="slide">` elements.
- The first nested slide is normally `layout-theme`. Its `h1` becomes the theme
  title used in the status rail and agenda.
- The top rail shows hierarchical positions such as `03.1 / 08` and
  `03.2 / 08`.
- The status rail always shows themes: **previous theme, current theme, up to
  three themes ahead**. The current theme gets the accent dot.

Use vertical stacks when several slides are closely connected: a theme opener
plus API/JSON/HTTP, or a concept plus its code examples.

## What is calculated

| Source                              | Output                             |
| ----------------------------------- | ---------------------------------- |
| `#deck-config.id`                   | deck code: `deck-01` → `DECK / 01` |
| `#deck-config.title`                | browser tab title                  |
| first `h1` of each horizontal theme | status outline + agenda            |
| horizontal / vertical position      | `03.1 / 08`, `03.2 / 08`           |
| current local timestamp             | bottom-right rail, updated live    |
| `data-qr="next"` / `"repo"`         | QR image, caption and alt text     |
| first child of the theme grid       | theme number                       |
| `.dimension > span:nth-child(2)`    | deck family + current year         |
| `data-auto="outline"`               | generated agenda                   |

Slide-specific things stay authored:

- stamps (`<span class="stamp">CORS / ORIGIN</span>`)
- terminal prompts (`<span class="prompt-mark">$</span> fetch /api --json`)
- slide titles, subtitles, copy and code
- `data-title` only when a long quote/statement needs a short rail label

## Layout presets

### Informational

| Layout                                                 | Use                                             |
| ------------------------------------------------------ | ----------------------------------------------- |
| `layout-cover` / `layout-closing`                      | Cover and closing with QR                       |
| `layout-theme`                                         | Theme/chapter divider with huge outlined number |
| `layout-split` + `split-7-5`, `split-5-7`, `split-6-6` | Two-column content                              |
| `layout-stack`                                         | Single-column content                           |
| `layout-columns`                                       | Two-column concept with divider                 |
| `layout-grid` + `grid-2` / `grid-3`                    | Process, features, states                       |
| `layout-table`                                         | Data table                                      |
| `layout-compare`                                       | Two code or text panels                         |
| `layout-code`                                          | Full-width code focus                           |
| `layout-agenda`                                        | Generated theme agenda                          |
| `layout-diagram`                                       | Mermaid diagram                                 |
| `layout-media`                                         | Full-height image, iframe or video + caption    |

### Transition / low-data

For one idea and one or two sentences.

| Layout             | Use                                      |
| ------------------ | ---------------------------------------- |
| `layout-statement` | Large statement and ghost word           |
| `layout-quote`     | Large quote and source                   |
| `layout-terminal`  | Large terminal command and output        |
| `layout-blueprint` | Crosshair, frame and measurement drawing |
| `layout-poster`    | Oversized word stack and accent block    |
| `layout-metric`    | One giant number and caption             |
| `layout-status`    | System/release status board              |
| `layout-empty`     | Deliberately empty pause screen          |

Transition text is plain `<p>`. The occurrence sets the role: display line,
accent line, then note/source/caption. No inner classes are needed.

## Components

- terminal / code panel with header, status, footer and blinking cursor
- bad/good compare panels
- callout, note, definition, rows and item lists
- 2×2 and 3-up grids with allowed/blocked marks
- loading / success / error state cards
- data table, timeline, stat strip, type scale
- QR plate generated locally
- Mermaid diagram, full-height media (image / iframe / video)
- Empty pause screen with a generated ghost word
- statement, quote, terminal, blueprint, poster, metric, status and empty transitions

Full markup and options: [`docs/AUTHORING.md`](docs/AUTHORING.md).

## Structure

```text
index.html                  Reference showcase deck
vite.config.js              Vite entries (add every deck here)
public/embed-demo.html      Local iframe demo used by layout-media
src/
  main.js                   Reveal config, plugins, tools wiring
  deck/
    config.js               Reads #deck-config, derives deck code
    chrome.js               Builds rails, status, numbering, kickers, QR,
                            agenda, theme numbers and dates
  plugins/
    mermaid.js              Lazy Mermaid loader
    qrcode.js               Local QR generation
  styles/
    tokens.css              Semantic design tokens
    base.css                Reset and reveal overrides
    layout.css              Canvas, 12-column grid, rails
    components.css          Informational components
    slides.css              Informational layout presets
    transitions.css         Transition / eye-candy presets
    highlight.css           Code theme
    tools.css               Chalkboard/custom-controls/search styling
    print.css               PDF/print behaviour
  assets/fonts/             Manrope, IBM Plex Sans/Mono, Saira Stencil One
public/img/                 Generated Signal icons and showcase SVG
docs/
  AUTHORING.md              Complete authoring reference
  design/                   Historical design archive and reference images
AGENTS.md                   Rules for AI agents working in this repo
```

## Tools mode

Annotation tools are opt-in so they never collide with the rails:

```text
index.html?tools=1
```

Set `"tools": true` in `#deck-config` to enable the same mode without a query
string.

- `B` chalkboard
- `C` transparent notes canvas
- `DEL` clear board
- palette left, board handle right, compact toolbar bottom-left

The vendored plugin sources remain unmodified. The visual layer is in
`src/styles/tools.css`; generated cursors/icons/board assets live in
`public/img/tools/`.

## Presentation features

- Speaker notes: reveal.js notes plugin (`S` opens the notes window).
- Search (`Ctrl` / `Cmd` + `Shift` + `F`), zoom (`Alt` / `Option` + click),
  overview (`O`), fullscreen (`F`) and the help overlay (`?`).
- Markdown slides via the reveal.js Markdown plugin.
- Fragments via `.fragment`; reduced motion disables their animation.
- Block and inline code highlighting, including JSON, JavaScript, CSS and text.
- Locally generated QR plates. A QR whose URL is `http` or `https` opens on
  click and with `Enter` / `Space`.
- Lazy Mermaid diagrams; decks without `.mermaid` never download the engine.
- Print / PDF: open `index.html?print-pdf` in Chrome and enable background
  graphics when printing.

## Typography

Self-hosted WOFF2 subsets, no Google Fonts request:

- **Manrope** — display, Cyrillic + Latin
- **IBM Plex Sans** — body, Cyrillic + Latin
- **IBM Plex Mono** — code, labels, rails, status
- **Saira Stencil One** — Latin-only kicker/stamp accent

Licences: [`LICENSES/`](LICENSES) and
[`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).

## Design rules

- 1600 × 900 canvas, 80 px side margins, 24 px gutters.
- 12-column grid aligned to the content origin.
- TV-safe sizes: main body 32 px, dense body 26 px, code 22 px, notes 16 px.
- No rounded cards, shadows, gradients, neon or background texture grid.
- Status rail is chrome, not a data table.
- Reduced motion disables cursor blink and fragments.
- If content does not fit, split the slide. Do not shrink the type.

## Deployment

The GitHub Actions workflow builds with Vite and publishes `dist/` to GitHub
Pages. The Pages source must be **GitHub Actions** (not legacy branch
deployment), because the source HTML imports `/src/main.js`.

For another static host, build and deploy `dist/`. `base: './'` keeps asset
paths portable.

Dependabot checks npm and GitHub Actions weekly. Patch and minor updates are
auto-merged after CI; major updates remain open for review.
