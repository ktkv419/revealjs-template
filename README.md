# Technical Modernism — reveal.js template

A presentation template built on **reveal.js 6** and **Vite 8**, with the
**Technical Modernism / Signal** visual system: near-black surfaces, off-white
type, a strict 12-column construction grid and one industrial-orange signal.

The repository ships two decks:

| File                             | Purpose                                                                            |
| -------------------------------- | ---------------------------------------------------------------------------------- |
| [`index.html`](index.html)       | Generic Russian-language template that demonstrates every slide archetype          |
| [`uidev-14.html`](uidev-14.html) | Full example: the old **UI DEV / 14 — FETCH** lecture, rebuilt for TV-safe reading |

Both decks share the same runtime, styles and fonts.

## Quick start

```bash
npm install
npm run dev       # http://localhost:8000
npm run build     # static production build in dist/
npm run preview   # preview the production build
npm run check     # lint + formatting + build
```

Requires Node.js 22.12 or newer.

## What is automated

Edit the deck content and a small JSON block; the runtime builds the rest.

- **Deck identity** — the repo/deck id in `#deck-config` becomes the deck code.
  `uidev-14` → `UIDEV/14`; `template` → `TEMPLATE`.
- **Slide numbers** — `01 / 30`, computed from the DOM.
- **Top and bottom rails** — deck code, current section, date and revision.
- **Status rail** — deck code plus a window of the deck outline, generated from
  the first `h1` of every top-level slide. The current item is marked.
- **Kickers** — `01 / API`, `SECTION 02 / …`, `END / UIDEV/14`.
- **Stamps** — current title plus the next outline title, e.g. `API / JSON`.
- **QR codes** — generated locally from the URL in `#deck-config`.
- **Grid, rails and status rail** — injected into every `.slide` automatically.

No per-slide navigation or metadata markup is required.

## Authoring a deck

A deck is one HTML file:

```html
<section class="slide slide-api" data-type="api" data-command="fetch /api --json">
  <div class="slide-body">
    <p class="prompt">
      <span class="prompt-mark">$</span>
      <span data-auto="command"></span>
    </p>

    <header class="slide-head">
      <h1>API</h1>
      <p class="subtitle">Application Programming Interface</p>
      <span class="stamp" data-auto="stamp"></span>
    </header>

    <!-- content -->
  </div>
</section>
```

### Deck config

Put this once in the document:

```html
<script type="application/json" id="deck-config">
  {
    "id": "uidev-14",
    "title": "FETCH",
    "lang": "ru",
    "date": "2026-04-12",
    "revision": "2.0",
    "next": {
      "label": "UIDEV-15",
      "url": "https://ktkv-presentations.github.io/uidev-15"
    },
    "repo": "https://github.com/ktkv-presentations/uidev-14"
  }
</script>
```

`id` is the source of the deck code. `next` fills the cover/closing QR plate;
`repo` is available for a repository QR. `date`, `revision` and `year` feed the
rails, dimensions and captions.

### Slide contract

- Each slide is a `<section class="slide …">` with a `data-type`.
- The **first `h1` is the title** and the source for the rails and outline.
- Use `data-title` only when the visible heading must differ.
- Use `data-tags="JSON, HTTP, 200"` only when the status rail needs extra
  metadata beyond the deck outline.
- Use `data-command="fetch /api --json"` for the optional terminal prompt.
- Use `data-stamp="CORS / 03"` only when the automatic stamp is wrong for the
  slide.
- Use `data-deck-field="code|date|year|revision|dimension|next-label|repo"` for
  metadata placeholders inside content; the runtime fills them from
  `#deck-config`.

### Slide types

| `data-type` | Composition                                               |
| ----------- | --------------------------------------------------------- |
| `cover`     | 8/4 split, large title, QR plate                          |
| `section`   | outlined 320 px number, large title, supporting line      |
| `api`       | 7/5 split, code panel left, definition/callout/note right |
| `content`   | title plus a free layout using the component classes      |
| `promise`   | two-column concept with states and methods                |
| `process`   | 2 × 2 process grid with allowed/blocked marks             |
| `table`     | thin data table, no vertical rules                        |
| `errors`    | two code panels, bad/good or side-by-side comparisons     |
| `states`    | three parallel state cards                                |
| `closing`   | cover echo with QR handover                               |

## Structure

```text
index.html                  Template deck
uidev-14.html               Full example deck
src/
  main.js                   Reveal config, plugins, tools wiring
  deck/
    config.js               Reads #deck-config and derives the deck code
    chrome.js               Injects grid, rails, status, kicker, stamps, QR
  plugins/
    mermaid.js              Lazy Mermaid loader
    qrcode.js               Local QR generation using the Signal palette
  styles/
    tokens.css              Semantic design tokens
    fonts.css               Self-hosted WOFF2 faces
    base.css                Reset and reveal overrides
    layout.css              Canvas, grid, rails, status rail
    components.css          Terminal, callout, process, table, QR, states
    slides.css              Archetype compositions
    highlight.css           Code theme
    tools.css               Chalkboard/custom-controls/search styling
    print.css               PDF/print behaviour
  assets/fonts/             Manrope, IBM Plex Sans/Mono, Saira Stencil One
public/img/tools/           Generated signal-style tool icons
docs/design/                Design handoff and reference images
```

To create a new deck, copy `index.html` and replace the slides and
`#deck-config`. To build more than one deck, add the HTML file to
`build.rollupOptions.input` in `vite.config.js`.

## Tools mode

The chalkboard and annotation controls are opt-in so they never collide with
the rails:

```text
index.html?tools=1
uidev-14.html?tools=1
```

In tools mode:

- `B` toggles the chalkboard;
- `C` toggles the transparent notes canvas;
- `DEL` clears the current board;
- the palette, board handle and compact toolbar use the Signal tokens.

The vendored plugin sources remain unmodified. The visual layer lives in
`src/styles/tools.css`; cursor and icon assets live in `public/img/tools/`.

## Typography

Self-hosted WOFF2 subsets, no Google Fonts request:

- **Manrope** — display and headlines, Cyrillic + Latin;
- **IBM Plex Sans** — body, Cyrillic + Latin;
- **IBM Plex Mono** — code, labels, rails, status;
- **Saira Stencil One** — Latin-only kicker/stamp accent.

Licenses are in [`LICENSES/`](LICENSES) and
[`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).

## Design notes

- 1600 × 900 canvas, 80 px side margins, 64 px top/bottom, 24 px gutters.
- 12-column grid aligned to the content origin.
- TV-safe sizes: API body 32 px, CORS body 26 px, code 22 px, notes 16 px.
- No rounded cards, shadows, gradients, neon or background texture grid.
- Status rail is chrome, not a data table.
- Reduced motion disables cursor blink and fragments.

The handoff in [`docs/design/`](docs/design/) is the visual reference.

## Deployment

The GitHub Actions workflow builds with Vite and publishes `dist/` to GitHub
Pages. The Pages source must be **GitHub Actions** (not the legacy branch
deployment), because the source HTML imports `/src/main.js`.

For another static host, build and deploy `dist/`. `base: './'` keeps the asset
paths portable.

## Updates

Dependabot checks npm and GitHub Actions weekly. Patch and minor updates are
auto-merged after CI passes; major updates remain open for review. See
[`.github/workflows/dependabot-auto-merge.yml`](.github/workflows/dependabot-auto-merge.yml).
