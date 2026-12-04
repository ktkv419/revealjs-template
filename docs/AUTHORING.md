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

## 2. Deck config

```html
<script type="application/json" id="deck-config">
  {
    "id": "uidev-14",
    "title": "FETCH — UI DEV 14",
    "lang": "ru",
    "next": {
      "label": "UIDEV-15",
      "url": "https://ktkv-presentations.github.io/uidev-15"
    },
    "repo": "https://github.com/ktkv-presentations/uidev-14"
  }
</script>
```

| Field   | Required | Effect                                                                   |
| ------- | -------- | ------------------------------------------------------------------------ |
| `id`    | yes      | Derives the deck code. `uidev-14` → `UIDEV/14`; `system` → `SYSTEM`.     |
| `code`  | no       | Explicit code override if the derived code is wrong.                     |
| `title` | yes      | Browser tab title. The `<title>` element in HTML is empty.               |
| `lang`  | no       | `ru` or `en`; controls document language and a few labels. Default `ru`. |
| `next`  | no       | Next-deck QR: `{ "label": "...", "url": "..." }`.                        |
| `repo`  | no       | Repository QR source.                                                    |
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
| Dimension label      | deck family + current year, e.g. `UIDEV / 2026`  |
| Tab title            | `#deck-config.title`                             |
| Agenda               | all horizontal themes except `data-omit-outline` |

## 4. Slide attributes

Only five generic attributes exist:

| Attribute             | Where                       | Purpose                                                                           |
| --------------------- | --------------------------- | --------------------------------------------------------------------------------- |
| `data-title="…"`      | `.slide`                    | Short label for rails/outline when the visible `h1` is a long quote or statement. |
| `data-omit-outline`   | `.slide`                    | Excludes the theme from the agenda. Use on cover, agenda and closing.             |
| `data-qr="next"`      | empty `<figure class="qr">` | Builds the next-deck QR plate.                                                    |
| `data-qr="repo"`      | empty `<figure class="qr">` | Builds the repository QR plate.                                                   |
| `data-auto="outline"` | empty `<ol class="agenda">` | Fills the agenda from the theme outline.                                          |

There is no slide-level `data-type`, `data-tags`, `data-command`, `data-stamp`
or `data-deck-field`.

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
    <div class="cover-layout">
      <div class="cover-copy">
        <h1>TITLE</h1>
        <p class="subtitle">Subtitle</p>
        <span class="accent-line" aria-hidden="true"></span>
        <p class="lead">One or two lines.</p>
        <div class="dimension" aria-hidden="true">
          <span class="dimension-line"></span>
          <span class="dimension-label"></span>
          <span class="dimension-line"></span>
        </div>
        <span class="stamp">DECK / 01</span>
      </div>
      <figure class="qr" data-qr="next"></figure>
    </div>
  </div>
</section>
```

`layout-closing` uses the same structure. The runtime recognises the last flat
slide as the closing for the `END / DECK` kicker.

#### `layout-theme`

Theme opener. Huge outlined number + title + supporting line.

```html
<section class="slide layout-theme">
  <div class="slide-body">
    <div class="theme-layout">
      <div class="theme-number" aria-hidden="true"></div>
      <div class="theme-copy">
        <h1>API</h1>
        <p class="lead">Supporting line.</p>
      </div>
    </div>
  </div>
</section>
```

#### `layout-split`

Two-column composition. Modifiers:

- `split-7-5` — main 7 columns, aside 5.
- `split-5-7` — aside 5 on the left, main 7 on the right.
- `split-6-6` — equal columns.

```html
<section class="slide layout-split">
  <div class="slide-body">
    <header class="slide-head">
      <h1>TITLE</h1>
      <p class="subtitle">Subtitle</p>
    </header>

    <div class="split split-7-5">
      <div class="split-main">…code or primary content…</div>
      <div class="split-aside">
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
  <div class="cell">
    <div class="cell-number">01 / STEP</div>
    <h3>Headline</h3>
    <p>Body.</p>
  </div>
</div>

<div class="grid-3">
  <div class="cell">…</div>
</div>
```

- `.cell.is-ok` → filled orange square.
- `.cell.is-blocked` → hollow square.

#### `layout-table`

```html
<div class="table-wrap">
  <table class="data-table">
    …
  </table>
  <p class="note">Source or caption.</p>
</div>
```

Table classes: `.num`, `.after`, `.delta` for alignment/accent.

#### `layout-compare`

Two equal panels. Use `.code-panel` for code or `.cell` for text.

```html
<div class="compare-grid">
  <div class="code-panel is-bad">…</div>
  <div class="code-panel is-good">…</div>
</div>
```

#### `layout-code`

Full-width code focus.

```html
<div class="code-focus">
  <div class="terminal">
    <div class="terminal-head"><span>LABEL</span><span class="terminal-status">STATUS</span></div>
    <pre><code class="language-js" data-trim data-noescape>…</code></pre>
    <div class="terminal-foot"><span class="terminal-cursor"></span>FOOT</div>
  </div>
</div>
```

Use `language-json`, `language-js`, `language-css`, `language-text`.
`data-trim` removes edge whitespace. With `data-noescape`, escape `<`, `>` and
`&` as `&lt;`, `&gt;`, `&amp;`.

#### `layout-columns`

Two-column concept with a vertical divider. Use `.two-col`, `.col-title`,
`.item-list`, `.item`, `.item-term`, `.item-desc`.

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
`.split-main` or `.split-aside`; it will fill the column width.

### Transition / low-data

Use for one idea and one or two sentences. **Plain `<p>` is the authoring
surface.** Do not add inner classes. The occurrence of the paragraph determines
its role. Outside these layouts, informational body text keeps its existing
classes (`.lead`, `.note`, `.definition`, `.cell p`, etc.); inside a transition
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
- `data-title` gives the short rail label and the ghost word.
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

#### `layout-quote`

```html
<section class="slide layout-quote" data-title="ЦИТАТА">
  <div class="slide-body">
    <p>First make it work. Then make it clear.</p>
    <p>— Engineering presentation rule</p>
  </div>
</section>
```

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

The accent block and the final note are generated.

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

| Component     | Classes                                                                                 | Use                                                 |
| ------------- | --------------------------------------------------------------------------------------- | --------------------------------------------------- |
| Kicker        | `.kicker`                                                                               | Generated. Do not write.                            |
| Stamp         | `.stamp`                                                                                | Slide-specific decorative code; write literal text. |
| Prompt        | `.prompt`, `.prompt-mark`                                                               | Literal terminal line.                              |
| Code panel    | `.terminal`, `.terminal-head`, `.terminal-foot`, `.terminal-status`, `.terminal-cursor` | Code and terminal output.                           |
| Compare panel | `.code-panel`, `.panel-label`, `.code-note`                                             | Bad/good or side-by-side code.                      |
| Callout       | `.callout`                                                                              | One highlighted statement.                          |
| Note          | `.note`                                                                                 | One short mono metadata line.                       |
| Definition    | `.definition`                                                                           | Main 32 px definition.                              |
| Rows          | `.rows`, `.row`, `.row-key`, `.row-value`                                               | Key/value lists, tool lists, steps.                 |
| Item list     | `.item-list`, `.item`, `.item-term`, `.item-desc`                                       | Concept columns.                                    |
| Grid          | `.grid-2`, `.grid-3`, `.cell`, `.cell-number`                                           | Process, features, comparison.                      |
| States        | `.state-grid`, `.state-card`, `.state-label`, `.state-glyph`                            | Loading / success / error.                          |
| Table         | `.data-table`                                                                           | Dense data.                                         |
| Timeline      | `.timeline`, `.timeline-item`, `.timeline-date`, `.timeline-title`, `.timeline-body`    | Roadmaps and history.                               |
| Stats         | `.stat-grid`, `.stat`, `.stat-value`, `.stat-label`                                     | Three key numbers.                                  |
| Type scale    | `.type-scale`, `.type-row`, `.type-size`, `.type-sample`, `.type-label`                 | Typography showcase.                                |
| Grid demo     | `.grid-demo`                                                                            | 12-column visual demonstration.                     |
| QR            | `.qr`, `.qr-label`, `.qr-box`, `.qr-caption`                                            | Generated from `data-qr`.                           |
| Dimension     | `.dimension`, `.dimension-line`, `.dimension-label`                                     | Generated cover metadata.                           |
| Media         | direct `<img>`, `<iframe>`, `<video>` inside `layout-media`                             | Full-height image / embed / video + caption.        |
| Diagram       | `.diagram`, `.diagram-meta`                                                             | Mermaid wrapper and generated footer.               |
| Transition    | plain `<p>` inside `layout-*` transition presets                                        | Occurrence-driven display / note styles.            |
| Empty screen  | `layout-empty`                                                                          | One line + ghost word + accent mark.                |

## 7. Styling rules

- Tokens live in `src/styles/tokens.css`.
- Informational layouts live in `src/styles/slides.css`.
- Components live in `src/styles/components.css`.
- Transition layouts live in `src/styles/transitions.css`.
- Tools UI lives in `src/styles/tools.css`.
- Do not put hex colours in component CSS.
- No rounded cards, shadows, gradients, neon or glow.
- Use the 1600 × 900 canvas, 80 px margins, 24 px gutters.
- Keep TV-safe sizes: API body 32 px, CORS body 26 px, code 22 px, notes 16 px.
- If content does not fit, split the slide. Do not shrink the type.

## 8. Tools mode

```text
index.html?tools=1
uidev-14.html?tools=1
```

- `B` chalkboard
- `C` transparent notes canvas
- `DEL` clear board
- palette on the left, board handle on the right, compact toolbar bottom-left

The vendor plugin sources are not modified. Generated tool icons live in
`public/img/tools/`.

## 9. Checklist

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
