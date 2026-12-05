# Authoring guide

This is the complete reference for building a deck with this template. For the
short version, start with [`README.md`](../README.md).

## 1. Mental model

A deck is one HTML file with:

1. a `#deck-config` JSON block;
2. a `.reveal > .slides` tree;
3. horizontal slides and optional vertical stacks;
4. one `h1` per slide;
5. layout classes and reusable components.

The runtime calculates deck code, tab title, outline, status rail, numbering,
kickers, theme numbers, dates and QR captions. The HTML contains only content.

### Slide skeleton

Most content slides use the same shell:

```html
<section class="slide layout-split split-7-5">
  <div class="slide-body">
    <header class="slide-head">
      <h1>Slide title</h1>
      <p class="subtitle">Optional subtitle</p>
      <span class="stamp">SECTION / CODE</span>
    </header>

    <!-- layout content -->
  </div>
</section>
```

- `layout-*` and `split-*` go on the `.slide`.
- `.slide-body` is the content area; `.slide-head` holds the title, subtitle and
  optional stamp.
- Cover, theme, closing and transition layouts use their own structure; see
  [Layout presets](#5-layout-presets).

## 2. Deck config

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

| Field   | Required | Effect                                                                   |
| ------- | -------- | ------------------------------------------------------------------------ |
| `id`    | yes      | Derives the deck code. `deck-01` → `DECK/01`; `system` → `SYSTEM`.       |
| `code`  | no       | Explicit code override if the derived code is wrong.                     |
| `title` | no       | Browser tab title. Falls back to the deck code and first theme.          |
| `lang`  | no       | `ru` or `en`; controls document language and a few labels. Default `ru`. |
| `next`  | no       | Next-deck QR: `{ "label": "...", "url": "..." }` or a URL string.        |
| `repo`  | no       | Repository QR source, used by `data-qr="repo"`.                          |
| `tools` | no       | Force tools mode without `?tools=1`.                                     |

There is **no configured date** and **no revision**. The bottom rail shows the
current local timestamp and refreshes it while the deck is open.

## 3. Horizontal and vertical structure

### Flat deck

```html
<div class="slides">
  <section class="slide layout-cover">…</section>
  <section class="slide layout-stack">…</section>
  <section class="slide layout-closing">…</section>
</div>
```

Each direct child is a horizontal theme. One slide per theme.

### Vertical stack

```html
<section>
  <section class="slide layout-theme">…theme opener…</section>
  <section class="slide layout-split">…sub-slide 1…</section>
  <section class="slide layout-code">…sub-slide 2…</section>
</section>
```

The wrapper `<section>` is the horizontal theme. Its nested `.slide` sections
are vertical sub-slides.

- The **first nested slide** is normally `layout-theme`. Its `h1` becomes the
  theme title used in the status rail and agenda.
- Subsequent nested slides use their own `h1` as the sub-slide title.
- The top rail shows the theme title and a hierarchical position:
  `03.1 / 08`, `03.2 / 08`, …
- A flat slide uses `03 / 08`.
- The status rail always shows **themes**, not sub-slides. All sub-slides of a
  stack highlight the same theme.

### Generated chrome

| Element              | Rule                                             |
| -------------------- | ------------------------------------------------ |
| Top-left rail        | deck code                                        |
| Top-right rail       | theme title + position                           |
| Status rail          | previous theme / current theme / 3 themes ahead  |
| Bottom-left rail     | theme, or `theme / sub-slide` when different     |
| Bottom-right rail    | current local timestamp (`YYYY-MM-DD HH:MM`)     |
| Kicker, cover        | deck code                                        |
| Kicker, theme opener | `THEME 01 / 05` (content themes)                 |
| Kicker, sub-slide    | `01.3` (content theme . vertical)                |
| Kicker, flat content | `01 / 05` (content themes)                       |
| Kicker, closing      | `END / DECK`                                     |
| Theme number         | content theme number `01`, `02`, …               |
| Dimension label      | deck family + current year, e.g. `DECK / 2026`   |
| Tab title            | `#deck-config.title`                             |
| Agenda               | all horizontal themes except `data-omit-outline` |

## 4. Slide attributes

The template adds five slide-level attributes:

| Attribute             | Where                       | Purpose                                                                           |
| --------------------- | --------------------------- | --------------------------------------------------------------------------------- |
| `data-title="…"`      | `.slide`                    | Short label for rails/outline when the visible `h1` is a long quote or statement. |
| `data-omit-outline`   | `.slide`                    | Excludes the theme from the agenda. Use on cover, agenda and closing.             |
| `data-qr="next"`      | empty `<figure class="qr">` | Builds the next-deck QR plate.                                                    |
| `data-qr="repo"`      | empty `<figure class="qr">` | Builds the repository QR plate.                                                   |
| `data-auto="outline"` | empty `<ol class="agenda">` | Fills the agenda from the theme outline.                                          |

If the URL for a `data-qr` plate is missing, the figure is hidden. For a custom
QR image instead of a generated plate, use
`<img data-type="qrcode" data-qr="https://example.com">`; optional
`data-qr-width`, `data-qr-invert`, `data-qr-dark` and `data-qr-light` override
the generated image.

There is no slide-level `data-type`, `data-tags`, `data-command`, `data-stamp`
or `data-deck-field`.

### Structure-first markup

Only the component root keeps a class. Inner elements are selected by position
in CSS. This keeps the HTML small and removes class names that do not add
meaning:

```html
<div class="timeline">
  <div>
    <div>01 / DISCOVER</div>
    <div>Context</div>
    <div>Goal, audience and constraints.</div>
  </div>
</div>
```

```css
.timeline > div { … }
.timeline > div > div:nth-child(1) { … date … }
.timeline > div > div:nth-child(2) { … title … }
.timeline > div > div:nth-child(3) { … body … }
```

The same rule applies to:

- `.rows > div` — key/value rows
- `.grid-2 > div` and `.grid-3 > div` — cells; first child is the number
- `.state-grid > div` — cards; first child is the label row
- `.terminal > div:first-child` — panel header; `> div:last-child` — footer
- `.code-panel > div:first-child` — panel label; `> div:last-child` — note
- `.stat-grid > div` — first child value, last child label
- `.type-scale > div` — first/second/third span are size, sample, label
- `.qr > p` — label; `> div` — QR box; `> figcaption` — caption
- `.agenda > li` — index and title spans
- `.two-col > div:nth-child(1)`, `.two-col > div:nth-child(3)` — left/right column; nth-child 2 is the rule
- `.compare-grid > div` — compare panel; add `.code-panel` for code

Stamps and terminal prompts are literal content:

```html
<span class="stamp">API / JSON</span>

<p class="prompt"><span class="prompt-mark">$</span> fetch /api --json</p>
```

## 5. Layout presets

### Informational

These are the established content layouts. Keep their visual language.

#### `layout-cover`

8/4 cover: copy left, QR right.

```html
<section class="slide layout-cover" data-omit-outline>
  <div class="slide-body">
    <div>
      <div>
        <h1>TITLE</h1>
        <p class="subtitle">Subtitle</p>
        <span class="accent-line" aria-hidden="true"></span>
        <p class="lead">One or two lines.</p>
        <div class="dimension" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <span class="stamp">DECK / 01</span>
      </div>
      <figure class="qr" data-qr="next"></figure>
    </div>
  </div>
</section>
```

The last direct `<div>` in `.slide-body` is the 12-column cover grid: copy
first, QR last.

`layout-closing` uses the same structure. The runtime recognises the last flat
slide as the closing for the `END / DECK` kicker.

#### `layout-theme`

Theme opener. Huge outlined number + title + supporting line.

```html
<section class="slide layout-theme">
  <div class="slide-body">
    <div>
      <div aria-hidden="true"></div>
      <div>
        <h1>API</h1>
        <p class="lead">Supporting line.</p>
      </div>
    </div>
  </div>
</section>
```

The grid's first child is the generated theme number; the last child is the
title/lead copy.

#### `layout-split`

Two-column composition. Modifiers:

- `split-7-5` — main 7 columns, aside 5.
- `split-5-7` — aside 5 on the left, main 7 on the right.
- `split-6-6` — equal columns.

The modifier goes on the `.slide`, not on the grid. The last direct `<div>` in
`.slide-body` is the split grid: its first child is the left column and its last
child is the right column. `split-7-5` makes the left column wider, `split-5-7`
makes the right column wider.

```html
<section class="slide layout-split split-7-5">
  <div class="slide-body">
    <header class="slide-head">
      <h1>TITLE</h1>
      <p class="subtitle">Subtitle</p>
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

#### `layout-stack`

Single-column content. Use `lead`, `rows`, `note`, `callout`, tables, timelines
or media inside.

#### `layout-grid`

2×2 or 3-up grid.

```html
<div class="grid-2">
  <div>
    <div>01 / STEP</div>
    <h3>Headline</h3>
    <p>Body.</p>
  </div>
</div>

<div class="grid-3">
  <div>…</div>
</div>
```

- Add `.is-marked` to the `grid-2` root: the third cell gets a filled square and
  the fourth a hollow square.

#### `layout-table`

```html
<table class="data-table">
  …
</table>
<p class="note">Source or caption.</p>
```

Data columns are right-aligned automatically; the third and fourth columns are
accent-coloured.

#### `layout-compare`

Two equal panels. Use `.code-panel` for code, or a plain `<div>` with a
number/heading/body for text.

```html
<div class="compare-grid">
  <div class="code-panel">…</div>
  <div class="code-panel">…</div>
</div>
```

```html
<div class="compare-grid">
  <div>
    <div>BEFORE</div>
    <h3>Manual chrome</h3>
    <p>Rails and dates were written on every slide.</p>
  </div>
  <div>
    <div>AFTER</div>
    <h3>Calculated chrome</h3>
    <p>Rails, status and dates come from structure and config.</p>
  </div>
</div>
```

#### `layout-code`

Full-width code focus.

```html
<section class="slide layout-code">
  <div class="slide-body">
    <header class="slide-head">
      <h1>CODE</h1>
      <p class="subtitle">One full-width code panel</p>
    </header>

    <div class="terminal">
      <div><span>LABEL</span><span>STATUS</span></div>
      <pre><code class="language-js" data-trim data-noescape>…</code></pre>
      <div><span aria-hidden="true"></span>FOOT</div>
    </div>
  </div>
</section>
```

Use `language-json`, `language-js`, `language-css`, `language-text`.
`data-trim` removes edge whitespace. With `data-noescape`, escape `<`, `>` and
`&` as `&lt;`, `&gt;`, `&amp;`.

#### `layout-columns`

Two-column concept with a vertical divider. Use only `.two-col`; its first and
third direct children are the columns, the second is the divider. Inside each
column, the first `<p>` is the column title, the next `<div>` is the item list,
and each item has two `<div>` children: term and description.

```html
<section class="slide layout-columns">
  <div class="slide-body">
    <header class="slide-head">
      <h1>CONCEPTS</h1>
      <p class="subtitle">Two related groups</p>
    </header>

    <div class="two-col">
      <div>
        <p>LEFT</p>
        <div>
          <div>
            <div>term</div>
            <div>description</div>
          </div>
        </div>
      </div>

      <div aria-hidden="true"></div>

      <div>
        <p>RIGHT</p>
        <div>
          <div>
            <div>term</div>
            <div>description</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
```

#### `layout-agenda`

```html
<section class="slide layout-agenda" data-omit-outline>
  <div class="slide-body">
    <header class="slide-head">
      <h1>ПЛАН</h1>
      <p class="subtitle">Five themes</p>
    </header>
    <ol class="agenda" data-auto="outline"></ol>
  </div>
</section>
```

The runtime excludes slides with `data-omit-outline` and numbers the remaining
themes from 01.

#### `layout-diagram`

```html
<div class="diagram">
  <pre class="mermaid">
flowchart LR
  A[HTML] --> B[Chrome]
  </pre>
</div>
```

Mermaid is lazy-loaded. The theme is styled with the same tokens.

#### `layout-media`

Minimal image / iframe / video slide. Put the media directly in `.slide-body`;
the media fills the remaining height and the final `<p>` becomes the caption.

```html
<section class="slide layout-media">
  <div class="slide-body">
    <header class="slide-head">
      <h1>IMAGE</h1>
      <p class="subtitle">SVG, screenshots and diagrams</p>
    </header>

    <img src="img/example.svg" alt="Description" />
    <p>FIG. 01 / CAPTION</p>
  </div>
</section>
```

```html
<section class="slide layout-media">
  <div class="slide-body">
    <header class="slide-head">
      <h1>IFRAME</h1>
      <p class="subtitle">Local page inside a slide</p>
    </header>

    <iframe src="embed-demo.html" title="Demo" loading="lazy"></iframe>
    <p>EMBED / LOCAL DEMO</p>
  </div>
</section>
```

`<video>` works the same way. For an image inside a split, put it in
the first or second child of the split grid; it will fill the column width.

### Transition / low-data

Use for one idea and one or two sentences. **Plain `<p>` is the authoring
surface.** Do not add inner classes. The occurrence of the paragraph determines
its role. Outside these layouts, informational body text keeps its existing
classes (`.lead`, `.note`, `.definition`, `.grid-2 p`, etc.); inside a transition
layout, plain `<p>` is display type.

| Slide content | Result                           |
| ------------- | -------------------------------- |
| 1 `p`         | one hero line                    |
| 2 `p`         | hero + note/source/caption       |
| 3 `p`         | hero + accent line + note        |
| 4 `p`         | hero + accent line + hero + note |

- The first and middle paragraphs are display type.
- The second paragraph is accent when it is not the last.
- The last paragraph is always the note/source/caption.
- `data-title` gives the short rail label. In `layout-statement` and `layout-empty` it also supplies the ghost word.
- The kicker is generated. Do not write it.

#### `layout-statement`

```html
<section class="slide layout-statement" data-title="ПРИНЦИП">
  <div class="slide-body">
    <p>Technologies should explain themselves.</p>
    <p>One screen. One thought. No extra noise.</p>
  </div>
</section>
```

The ghost word, accent line and final note styling are generated from `data-title`
and the paragraph order.

#### `layout-quote`

```html
<section class="slide layout-quote" data-title="ЦИТАТА">
  <div class="slide-body">
    <p>First make it work. Then make it clear.</p>
    <p>— Engineering presentation rule</p>
  </div>
</section>
```

The oversized quote mark is generated by CSS.

#### `layout-terminal`

Keep the generic `.terminal` wrapper; write only plain `<p>` children.

```html
<section class="slide layout-terminal" data-title="ЗАПУСК">
  <div class="slide-body">
    <div class="terminal">
      <p>deploy --prod</p>
      <p>Build complete. 0 errors.</p>
    </div>
  </div>
</section>
```

The first paragraph is the command; the last is the output. The panel head,
footer and cursor are generated by CSS.

#### `layout-blueprint`

```html
<section class="slide layout-blueprint" data-title="АРХИТЕКТУРА">
  <div class="slide-body">
    <p>Schema first. Then code.</p>
    <p>Architecture is complexity management.</p>
  </div>
</section>
```

Crosshair, frame, corner accents and the figure label are generated.

#### `layout-poster`

```html
<section class="slide layout-poster" data-title="СИГНАЛ">
  <div class="slide-body">
    <p>BUILD</p>
    <p>SHIP</p>
    <p>REPEAT</p>
    <p>One cycle. Three steps.</p>
  </div>
</section>
```

The accent block is generated; the last paragraph becomes the note.

#### `layout-metric`

```html
<section class="slide layout-metric" data-title="РЕЗУЛЬТАТ">
  <div class="slide-body">
    <p>0</p>
    <p>errors</p>
    <p>Build passes without warnings.</p>
    <p>CI / PIPELINE</p>
  </div>
</section>
```

Paragraph roles: value, unit, caption, note.

#### `layout-status`

```html
<section class="slide layout-status" data-title="СТАТУС">
  <div class="slide-body">
    <header class="slide-head">
      <h1>SYSTEM READY</h1>
      <p class="subtitle">Three checks before release</p>
    </header>

    <p>BUILD / OK / 2.4 S</p>
    <p>TESTS / OK / 128</p>
    <p>DEPLOY / READY / 0 BLOCKERS</p>
  </div>
</section>
```

The `h1` is the heading; every following `p` is a status row. Style the row
text with slash separators.

#### `layout-empty`

A mostly empty screen: one accent mark, one line, one ghost word.

```html
<section class="slide layout-empty" data-title="ПАУЗА">
  <div class="slide-body">
    <h1 class="sr-only">ПАУЗА</h1>
    <p>Pause. Questions after this block.</p>
  </div>
</section>
```

Use it for breathing room, a speaker pause, or a deliberate empty beat.

## 6. Components

| Component     | Classes                                                     | Use                                                     |
| ------------- | ----------------------------------------------------------- | ------------------------------------------------------- |
| Kicker        | `.kicker`                                                   | Generated. Do not write.                                |
| Stamp         | `.stamp`                                                    | Slide-specific decorative code; write literal text.     |
| Prompt        | `.prompt`, `.prompt-mark`                                   | Literal terminal line.                                  |
| Code panel    | `.terminal`                                                 | Code and terminal output; inner parts by position.      |
| Compare panel | `.code-panel`                                               | Code comparison; label/body/note by position.           |
| Callout       | `.callout`                                                  | One highlighted statement.                              |
| Note          | `.note`                                                     | One short mono metadata line.                           |
| Definition    | `.definition`                                               | Main 32 px definition.                                  |
| Subtitle      | `.subtitle`                                                 | Slide subtitle/definition line.                         |
| Lead          | `.lead`                                                     | One-paragraph summary.                                  |
| Accent line   | `.accent-line`                                              | Short orange rule under cover copy.                     |
| Screen reader | `.sr-only`                                                  | Visible to assistive tech only; use for a hidden `h1`.  |
| Rows          | `.rows`                                                     | Key/value lists, tool lists, steps.                     |
| Item list     | `.two-col`                                                  | Concept columns; inner parts by position.               |
| Grid          | `.grid-2`, `.grid-3`, `.is-marked`                          | Process, features; inner cells by position.             |
| States        | `.state-grid`                                               | Loading / success / error; cards by position.           |
| Table         | `.data-table`                                               | Dense data.                                             |
| Timeline      | `.timeline`                                                 | Roadmaps and history; inner parts by position.          |
| Stats         | `.stat-grid`                                                | Three key numbers; inner parts by position.             |
| Type scale    | `.type-scale`                                               | Typography showcase; rows by nth-child.                 |
| Grid demo     | `.grid-demo`                                                | 12-column visual demonstration.                         |
| QR            | `.qr`                                                       | Generated from `data-qr`; inner parts by position.      |
| Agenda        | `.agenda`                                                   | Generated list inside `layout-agenda`.                  |
| Dimension     | `.dimension`                                                | Generated cover metadata; label is `span:nth-child(2)`. |
| Media         | direct `<img>`, `<iframe>`, `<video>` inside `layout-media` | Full-height image / embed / video + caption.            |
| Diagram       | `.diagram`                                                  | Mermaid wrapper; footer is the last direct div.         |
| Transition    | plain `<p>` inside `layout-*` transition presets            | Occurrence-driven display / note styles.                |
| Empty screen  | `layout-empty`                                              | One line + ghost word + accent mark.                    |

## 7. Styling rules

- Tokens live in `src/styles/tokens.css`.
- Informational layouts live in `src/styles/slides.css`.
- Components live in `src/styles/components.css`.
- Transition layouts live in `src/styles/transitions.css`.
- Tools UI lives in `src/styles/tools.css`.
- Do not put hex colours in component CSS.
- Do not use inline `style=` attributes in slides; encode spacing in CSS.
- No rounded cards, shadows, gradients, neon or glow.
- Use the 1600 × 900 canvas, 80 px margins, 24 px gutters.
- Keep TV-safe sizes: main body 32 px, dense body 26 px, code 22 px, notes 16 px.
- If content does not fit, split the slide. Do not shrink the type.

## 8. Presentation features

Reveal.js integrations that are already wired:

| Feature           | How to use                                                                                                 |
| ----------------- | ---------------------------------------------------------------------------------------------------------- |
| Speaker notes     | `<aside class="notes">…</aside>`; press `S` for the notes window.                                          |
| Search            | `Ctrl` / `Cmd` + `Shift` + `F`.                                                                            |
| Zoom              | `Alt` / `Option` + click.                                                                                  |
| Overview          | `O`; fullscreen is `F`, help is `?`.                                                                       |
| Fragments         | Add `.fragment`; animation is disabled under reduced motion.                                               |
| Markdown          | `<section data-markdown>` with the usual reveal.js Markdown syntax.                                        |
| Code highlighting | Add `language-js`, `language-json`, `language-css` or `language-text`. Inline `<code>` is highlighted too. |
| QR links          | A generated or custom QR with an `http(s)` URL opens on click and on `Enter` / `Space`.                    |
| PDF               | Open `index.html?print-pdf` in Chrome; enable background graphics when printing.                           |

The print stylesheet keeps the dark canvas and hides tools/search chrome.

## 9. Tools mode

```text
index.html?tools=1
```

Set `"tools": true` in `#deck-config` for the same behaviour without a query
string.

- `B` chalkboard
- `C` transparent notes canvas
- `DEL` clear board
- palette on the left, board handle on the right, compact toolbar bottom-left

The vendor plugin sources are not modified. Generated tool icons live in
`public/img/tools/`.

## 10. Adding another deck

Copy `index.html` to a new file, then give it a unique `#deck-config.id` and
title. A second deck works in `npm run dev` automatically; production builds
need an entry in `vite.config.js`:

```js
rollupOptions: {
  input: {
    index: resolve(root, 'index.html'),
    myTalk: resolve(root, 'my-talk.html'),
  },
},
```

Each entry becomes an HTML file in `dist/`. Keep asset paths relative so the
build stays portable.

## 11. Checklist

- [ ] Every slide has an `h1` or `data-title`.
- [ ] First slide is `layout-cover` + `data-omit-outline`.
- [ ] Last slide is `layout-cover`/`layout-closing` + `data-omit-outline`.
- [ ] Agenda uses `data-auto="outline"` and `data-omit-outline`.
- [ ] Vertical themes start with `layout-theme`.
- [ ] Stamps are literal and slide-specific.
- [ ] Prompts are literal.
- [ ] No date, revision, slide-level `data-type`, `data-tags` or `data-deck-field`.
- [ ] Code blocks use `data-trim` and `data-noescape`.
- [ ] No overflow at 1600 × 900.
- [ ] `npm run check` passes.
- [ ] Browser audit has no console errors or 404s.
