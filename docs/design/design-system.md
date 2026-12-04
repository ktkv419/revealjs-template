# Design system

This is the concrete system behind the chosen **Versatile / TV-safe** direction.
It assumes the conceptual brief in the root [`DESIGN.md`](../../DESIGN.md), but replaces
the earlier Tokyo Night visual layer entirely.

## 1. Canvas and grid

| Property                      | Value                                      |
| ----------------------------- | ------------------------------------------ |
| Aspect ratio                  | 16:9                                       |
| Design canvas                 | **1600 × 900**                             |
| Outer margins                 | **80 px** left/right, **64 px** top/bottom |
| Grid                          | **12 columns**                             |
| Gutters                       | **24 px**                                  |
| Column width                  | **98 px**                                  |
| Content width                 | **1440 px**                                |
| Content area (content slides) | x 80–1520, y 120–800                       |
| Top rail                      | y 40                                       |
| Status rail                   | y 64 (top border)                          |
| Grid overlay                  | x 80–1520, y 64–836                        |
| Bottom rail                   | y 860                                      |
| Baseline unit                 | **8 px**                                   |

Grid math:

```text
1600 - (80 × 2) = 1440 content width
1440 - (24 × 11) = 1176 column space
1176 / 12 = 98 px per column
```

The grid overlay must share the same origin as the content. Do **not** use a 40 px
background texture grid; it will drift against the 12-column layout.

The chosen Versatile uses only vertical column lines plus top/bottom rules. No
diagonal scratch texture.

### Grid overlay CSS shape

```css
.slide-grid {
  position: absolute;
  inset: 64px 80px;
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 24px;
  opacity: 0.13;
  pointer-events: none;
  z-index: 0;
}

.slide-grid span {
  border-left: 1px solid var(--line-soft);
}

.slide-grid span:last-child {
  border-right: 1px solid var(--line-soft);
}
```

Add top/bottom rules at `64px` and `836px`.

The grid is decorative: render it with `aria-hidden="true"`.

## 2. Colour tokens

The final direction is the **Signal** edition: near-black, graphite, off-white,
industrial orange. No gradients, no glow, no glass.

### Semantic tokens

| Token                | Value                   | Use                                     |
| -------------------- | ----------------------- | --------------------------------------- |
| `--bg-canvas`        | `#080A0C`               | slide background                        |
| `--bg-raised`        | `#0D1115`               | alternate surface                       |
| `--bg-panel`         | `#151B21`               | terminal, code, callout panels          |
| `--line-strong`      | `#242D35`               | structural rules                        |
| `--line-soft`        | `#1A222A`               | grid, fine rules                        |
| `--text-primary`     | `#F1F3F4`               | headlines, primary text                 |
| `--text-secondary`   | `#B9C1C8`               | body, status rail, notes                |
| `--text-muted`       | `#737F89`               | metadata on canvas only                 |
| `--text-panel-muted` | `#8A96A0`               | terminal chrome on the panel (5.74:1)   |
| `--accent`           | `#FF633D`               | signal, key data, prompt, allowed state |
| `--accent-soft`      | `rgb(255 99 61 / 0.12)` | callout background                      |
| `--accent-contrast`  | `#080A0C`               | text on solid accent                    |
| `--code-key`         | `#F1F3F4`               | JSON keys, code punctuation             |
| `--code-value`       | `#9AA5CE`               | JSON values (7.14:1 on panel)           |
| `--code-string`      | `#B9C1C8`               | strings, plain code                     |
| `--code-prompt`      | `#FF633D`               | `$` prompt                              |
| `--code-comment`     | `#8A96A0`               | comments, line numbers                  |
| `--focus-ring`       | `#FF633D`               | keyboard focus                          |
| `--selection-bg`     | `rgb(255 99 61 / 0.25)` | text selection                          |

Optional status colours, not used by the Versatile default:

| Token             | Value     | Use                               |
| ----------------- | --------- | --------------------------------- |
| `--status-ok`     | `#B6E65A` | positive state if a deck needs it |
| `--status-warn`   | `#FFB020` | warning                           |
| `--status-danger` | `#F04452` | critical                          |

The Versatile default uses orange for both "allowed" and emphasis, plus an
orange filled square / hollow square distinction. Do not rely on colour alone.

### Contrast

Measured with WCAG relative luminance:

| Pair                          | Ratio                                      |
| ----------------------------- | ------------------------------------------ |
| `--text-primary` on canvas    | **17.81:1**                                |
| `--text-secondary` on canvas  | **10.88:1**                                |
| `--text-muted` on canvas      | **4.84:1**                                 |
| `--accent` on canvas          | **6.71:1**                                 |
| `--text-primary` on panel     | **15.58:1**                                |
| `--text-secondary` on panel   | **9.52:1**                                 |
| `--text-muted` on panel       | **4.23:1** — do not use for essential text |
| `--text-panel-muted` on panel | **5.74:1**                                 |
| `--code-value` on panel       | **7.14:1**                                 |
| `--accent` on panel           | **5.87:1**                                 |
| `--text-primary` on callout   | **15.74:1**                                |
| `--accent` on callout         | **5.93:1**                                 |

Rule: `--text-muted` is only for non-essential metadata on the canvas. On the
dark panel, use `--text-panel-muted` or `--code-value`.

### No hardcoded colours

Components must use semantic tokens only. Themes override token blocks, not
component rules. A future edition should be a small token override, for example:

```css
[data-edition='telemetry'] {
  --accent: #54b9cf;
  --accent-soft: rgb(84 185 207 / 0.12);
  --focus-ring: #54b9cf;
}
```

## 3. Typography

### Families

| Role           | Family                | Weights     | Cyrillic | Notes                          |
| -------------- | --------------------- | ----------- | -------- | ------------------------------ |
| Display        | **Manrope**           | 600/700/800 | yes      | headlines, titles              |
| Body           | **IBM Plex Sans**     | 400/500/600 | yes      | paragraphs, definitions        |
| Mono           | **IBM Plex Mono**     | 400/500     | yes      | labels, code, status, metadata |
| Stencil accent | **Saira Stencil One** | 400         | **no**   | Latin-only kickers, stamps     |

Do **not** use Space Grotesk, Anton or Special Elite for Russian text. They have
no Cyrillic coverage. Oswald was only used in the archived G3 experiment.

Production recommendation: self-host WOFF2 files (Fontsource or direct download)
with `font-display: swap`. Keep the Google Fonts URLs as the fallback reference.

### TV-safe type scale

The target is a 60-inch TV at 4–6 m. Sizes below are design pixels on the
1600 × 900 canvas. See [readability.md](readability.md) for the angular math.

| Role                  |       Size | Weight | Line height | Tracking | Colour                     |
| --------------------- | ---------: | -----: | ----------: | -------: | -------------------------- |
| Cover title           | **164 px** |    800 |        0.84 |  -0.07em | primary                    |
| API title             |  **96 px** |    800 |        0.90 |  -0.06em | primary                    |
| CORS / slide title    |  **64 px** |    800 |        1.02 |  -0.05em | primary                    |
| Cover subtitle        |  **34 px** |    400 |        1.35 |        0 | secondary                  |
| Subtitle              |  **30 px** |    400 |        1.35 |        0 | secondary                  |
| API body / definition |  **32 px** |    400 |        1.45 |        0 | secondary                  |
| CORS body             |  **26 px** |    400 |        1.40 |        0 | secondary                  |
| Callout               |  **28 px** |    400 |        1.40 |        0 | primary                    |
| Code                  |  **22 px** |    400 |        1.55 |        0 | code tokens                |
| Inline code           |  **19 px** |    400 |        1.40 |        0 | primary                    |
| Note / metadata       |  **16 px** |    400 |        1.50 |   0.08em | secondary, uppercase       |
| Kicker                |  **18 px** |    400 |        1.30 |   0.12em | accent, uppercase, stencil |
| Stamp                 |  **13 px** |    400 |        1.20 |   0.12em | accent, uppercase, stencil |
| Status rail           |  **14 px** |    400 |        1.00 |   0.06em | secondary, uppercase, mono |
| Top / bottom rail     |  **18 px** |    400 |        1.00 |   0.08em | muted, uppercase, mono     |
| Prompt                |  **16 px** |    400 |        1.40 |   0.02em | secondary, mono            |
| Terminal head         |  **15 px** |    400 |        1.40 |   0.08em | panel-muted, uppercase     |
| Terminal foot         |  **14 px** |    400 |        1.40 |   0.08em | panel-muted, uppercase     |
| Process number        |  **15 px** |    400 |        1.30 |   0.08em | accent, uppercase, mono    |
| Process headline      |  **30 px** |    700 |        1.05 |  -0.02em | primary                    |
| Process body          |  **26 px** |    400 |        1.40 |        0 | secondary                  |
| Process inline code   |  **19 px** |    400 |        1.40 |        0 | primary                    |

### Typographic rules

- Headlines are **sentence case** in Russian; Latin acronyms can stay uppercase.
- Labels, status, rails, notes and stamps are uppercase.
- Left-align everything. **Never justify.**
- Body line length target: 45–60 characters; maximum ~70.
- Do not use mono for paragraphs.
- Do not use stencil/typewriter for Russian.
- Use `text-wrap: balance` on large headlines where supported; avoid manual line
  breaks that break on different content.
- Keep one primary message per slide.

## 4. Chrome

### Top rail

- 18 px IBM Plex Mono, uppercase, 0.08em tracking, muted.
- Left: deck/system name, e.g. `TECHNICAL MODERNISM`.
- Right: lecture/section + slide number, e.g. `UI DEV / 14` and `02 / 05`.
- The rail is not decorative clutter: it is the navigation and ownership layer.

### Status rail

- 14 px IBM Plex Mono, uppercase, 0.06em tracking, **secondary** colour.
- Top border `1px solid var(--line-soft)` at y 64.
- Orange 5 px square at the start.
- Separators `--line-strong`.
- 4–6 items maximum, e.g.:

```text
SYS/14 / FETCH / API / JSON / ASYNC / CORS
SYS/14 / CORS / ORIGIN / HTTP / ACL
```

- Must contain **real system/deck metadata**, not fake telemetry and not metrics.
- Do not use stencil at this size. Mono is the readable choice.

### Bottom rail

- 18 px IBM Plex Mono, uppercase, 0.08em tracking, muted.
- Left: section/identifier, e.g. `FETCH / API`.
- Right: date/version, e.g. `2026` and `REV 2.0`.
- Hide reveal.js's default slide number; the rails own the numbering.

### Grid and stamps

- The 12-column grid is the only large line system.
- No corner registration marks in Versatile. They were a Designer-mode device.
- Stamps are small, rotated -6°, 2 px accent border, stencil type:
  `FETCH / API`, `API / JSON`, `CORS / 03`.
- A stamp is an accent, not a container. Maximum one per slide.

### Prompt / cursor

- Optional terminal accent, used on code/data slides.
- 16 px IBM Plex Mono, secondary; `$` is accent.
- Example: `$ fetch /api --json`, `$ cors --trace`.
- Cursor: 9 × 17 px accent block, 1.1 s step blink.
- Respect `prefers-reduced-motion`; replace blink with a static block.

## 5. Components

### Terminal panel

- Background `--bg-panel`, 1 px `--line-strong` border, **no radius**.
- Header: 15 px mono, uppercase, panel-muted, 1 px bottom border.
- Header right slot: `200 OK` in accent.
- Code: 22 px mono, 1.55 line height, 20–22 px padding.
- Footer: 14 px mono, 1 px top border, cursor + label.
- JSON syntax colours: keys `--code-key`, values `--code-value`, punctuation
  `--code-key`, strings `--code-string`, prompt `--code-prompt`.
- No line numbers in the Versatile default; they are optional for dense code.
- Avoid horizontal scrolling on the TV; wrap or split the code instead.

### Callout

- 2 px left border in accent.
- Background `--accent-soft`.
- Padding 18 × 20 px.
- 28 px body, primary text; the API name can be accent + 500 weight.
- No rounded corners, no shadow.

### Note

- 16 px mono, uppercase, 0.08em tracking, secondary colour.
- Used for a single supporting statement, e.g. “Обмен данными происходит при
  помощи JSON формата”.
- Do not turn notes into a second paragraph.

### Process grid (CORS)

- 2 × 2 grid, 1 px `--line-strong` outer border, 1 px dividers.
- Cell min-height **220 px** for TV-safe text.
- Cell padding 22 × 24 px.
- Number: 15 px mono, accent, uppercase.
- Headline: 30 px Manrope 700.
- Body: 26 px IBM Plex Sans.
- Inline code: 19 px IBM Plex Mono.
- Allowed: 12 px filled accent square at top right.
- Blocked: 12 px hollow muted square at top right.
- No rounded cards; the grid itself is the visual structure.

### QR plate

- QR box **240 × 240 px** in Versatile.
- Light surface `#F1F3F4`; dark modules.
- Caption 14 px mono: `UIDEV-15` / `SYS-14`.
- Keep the QR real and scannable; do not generate fake patterns.
- The QR is a functional element, not decoration.

### Cover

- 8/4 split: copy left, QR plate right.
- Title 164 px Manrope 800.
- Subtitle 34 px IBM Plex Sans.
- Accent line 96 × 2 px.
- Lead 32 px, max-width ~620 px.
- Dimension line with real metadata (`UI DEV / 2026`).
- One stamp.
- Small QR, not the full poster treatment of Designer mode.

### Slide number

- Use the rail (`01 / 05`), not reveal.js's corner slide number.
- Keep numbering consistent across the deck.

## 6. Layout rules

- Use CSS Grid for the 12 columns; do not hand-place margins.
- Content slides: top 120, bottom 100, left/right 80.
- Cover: same margins, 8/4 split.
- API: 7/5 split, code panel left, definition/callout/note right.
- CORS: full-width 2×2 process grid.
- Section dividers: large number + title, sparse metadata, no cards.
- Data tables: thin horizontal rules, mono numerals, right-aligned numbers,
  accent only on the key row.
- Dense slides: split rather than shrink.

## 7. Motion

Recommended for reveal.js:

- Slide transition: `fade`, fast.
- Background transition: `none`.
- Fragments: opacity + 8 px translate, 180 ms, no bounce.
- Diagram draw: stroke-dashoffset only for process/architecture slides.
- Cursor blink: 1.1 s step; static under `prefers-reduced-motion`.
- No glitch, scanline animation, parallax or continuous pulse.

## 8. What not to do

- No 40 px texture grid.
- No diagonal scratches.
- No corner registration marks in Versatile.
- No rounded cards, shadows, glass, gradients or neon.
- No stencil/typewriter Russian.
- No status rail as a data table.
- No tiny text below the TV-safe minimums.
- No fake coordinates, fake telemetry or meaningless numbers.
- No colour-only meaning.
