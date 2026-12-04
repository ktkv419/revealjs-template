# Implementation handoff — reveal.js

> **Status:** implemented. This document is retained as the implementation
> reference; the current source in `src/` and the two deck HTML files are
> authoritative.

This document is for the next session. It describes what to build, not a finished
implementation. No reveal.js code has been changed by the design work.

## 1. Starting point

The visual source of truth is:

`/Users/pasha/Code/projects/revealjs-design-lab`

Useful tags:

- `chosen-versatile-tv` — **the current design**
- `best-e1` — earlier fallback
- `round-07` — TV-safe readability round

The template repo is already on the modern foundation:

- **reveal.js 6.0.2**
- **Vite 8.x**
- **Node.js 22.12+**
- local QR generation, lazy-loaded Mermaid, local fonts
- Tailwind 4 available, but not required for the layout system
- no Gulp and no Tailwind CDN

The design layer has been replaced by the Signal theme. The main files that were
replaced or rewritten are:

| File                                   | Action                                                |
| -------------------------------------- | ----------------------------------------------------- |
| `src/styles/tokyo-night.css`           | replace with the new token/base/theme layer           |
| `src/styles/highlight-tokyo-night.css` | replace with the new code theme                       |
| `src/styles/fonts.css`                 | add Manrope, IBM Plex Sans/Mono and Saira Stencil One |
| `src/main.js`                          | new reveal config, plugin set and font imports        |
| `index.html`                           | replace the demo content with uidev-14                |
| `src/styles/chalkboard-overrides.css`  | remove or turn into optional tools styling            |

The design itself is framework-independent; the tokens and layouts work with any
reveal.js 6 setup. If the working tree is ever reset to the old reveal.js 5/Gulp
template, modernize the foundation first, then apply this design layer.

Update `package.json` description/keywords/homepage after the new theme lands; it
still says Tokyo Night.

## 2. Recommended source structure

```text
src/
  main.js
  styles/
    tokens.css
    base.css
    grid.css
    components.css
    slides.css
    editions/
      signal.css          # optional; token overrides only
  fonts/
    manrope/
    ibm-plex-sans/
    ibm-plex-mono/
    saira-stencil/
index.html
```

If the project already has a different structure, keep the same separation:

1. **tokens** — colours, type scale, spacing, grid values;
2. **base** — fonts, reset, reveal overrides;
3. **grid** — the aligned 12-column overlay;
4. **components** — rails, status, terminal, callout, process, QR;
5. **slides** — cover/API/CORS and the rest of the archetypes.

Do not put hex colours in component files. Components consume semantic tokens.

## 3. reveal.js config

```js
Reveal.initialize({
  width: 1600,
  height: 900,
  margin: 0,
  center: false,
  hash: true,

  // The design has its own chrome: rails, status rail, slide numbers.
  controls: false,
  progress: false,
  slideNumber: false,

  transition: 'fade',
  transitionSpeed: 'fast',
  backgroundTransition: 'none',

  // Keep the mobile scroll-view workaround from the Vite/reveal 6 setup
  // if the branch still needs it.
  // scrollActivationWidth: null,
})
```

Why:

- **1600 × 900** is the design canvas. reveal.js scales it to the 16:9 TV.
- **margin: 0** because the layout owns the 80 px margins.
- **center: false** because the slides use their own absolute/grid composition.
- **controls/progress/slideNumber: false** because the rails and status rail are the
  navigation chrome. If usability testing shows that arrow controls are needed,
  style them as thin accent arrows instead of enabling the default UI unchanged.
- **fade** matches the motion spec. Use `none` if the room requires zero motion.

If the deck is Russian, set `<html lang="ru">`.

## 4. DOM skeleton

```html
<section class="slide slide-api">
  <div class="slide-grid" aria-hidden="true">
    <span></span><span></span><span></span><span></span><span></span><span></span> <span></span
    ><span></span><span></span><span></span><span></span><span></span>
  </div>

  <header class="rail rail-top">
    <span class="rail-strong">TECHNICAL MODERNISM</span>
    <span class="rail-meta">
      <span>UI DEV / 14</span>
      <span>02 / 05</span>
    </span>
  </header>

  <div class="status-rail" aria-label="System status">
    <span class="status-item"><span class="status-dot"></span>SYS/14</span>
    <span class="status-sep">/</span>
    <span class="status-item hot">API</span>
    <span class="status-sep">/</span>
    <span class="status-item">JSON</span>
    <span class="status-sep">/</span>
    <span class="status-item">HTTP</span>
    <span class="status-sep">/</span>
    <span class="status-item">200</span>
  </div>

  <div class="slide-body">
    <div class="prompt"><span class="prompt-mark">$</span> fetch /api --json</div>
    <div class="kicker">01 / API</div>
    <h2 class="slide-title">API</h2>
    <p class="slide-subtitle">Application Programming Interface</p>
    <div class="stamp">API / JSON</div>

    <div class="api-layout">
      <div class="terminal">
        <div class="terminal-head">
          <span>JSON / RESPONSE</span>
          <span class="terminal-status">200 OK</span>
        </div>
        <pre class="code"><code>...</code></pre>
        <div class="terminal-foot">
          <span class="cursor"></span>
          JSON / APPLICATION
        </div>
      </div>

      <div class="api-side">
        <p class="definition">...</p>
        <div class="callout"><b>Web API</b> — ...</div>
        <div class="note">...</div>
      </div>
    </div>
  </div>

  <footer class="rail rail-bottom">
    <span class="rail-strong">API / JSON</span>
    <span class="rail-meta">
      <span>2026-04-12</span>
      <span>REV 2.0</span>
    </span>
  </footer>
</section>
```

### Layout coordinates

- `.slide` — 1600 × 900, `position: relative`, `overflow: hidden`.
- `.rail` — absolute, left/right 80, top 40 / bottom 40.
- `.status-rail` — absolute, left/right 80, top 64, border-top.
- `.slide-body` — absolute, left/right 80, top 120, bottom 100.
- `.slide-grid` — absolute, inset 64px 80px.

The cover uses an 8/4 grid inside `.slide-body`; API uses 7/5; CORS uses a 2 × 2
grid. See [slide-archetypes.md](slide-archetypes.md).

## 5. CSS tokens

Start with the token block from [design-system.md](design-system.md). At minimum:

```css
:root {
  --bg-canvas: #080a0c;
  --bg-panel: #151b21;
  --line-strong: #242d35;
  --line-soft: #1a222a;

  --text-primary: #f1f3f4;
  --text-secondary: #b9c1c8;
  --text-muted: #737f89;
  --text-panel-muted: #8a96a0;

  --accent: #ff633d;
  --accent-soft: rgb(255 99 61 / 0.12);

  --code-key: #f1f3f4;
  --code-value: #9aa5ce;
  --code-string: #b9c1c8;
  --code-prompt: #ff633d;
  --code-comment: #8a96a0;

  --font-display: 'Manrope', sans-serif;
  --font-body: 'IBM Plex Sans', sans-serif;
  --font-mono: 'IBM Plex Mono', monospace;
  --font-stencil: 'Saira Stencil One', sans-serif;

  --slide-w: 1600px;
  --slide-h: 900px;
  --margin-x: 80px;
  --margin-y: 64px;
  --gutter: 24px;
  --cols: 12;
}
```

The values are documented, not final code. Keep them in `tokens.css`, not in
`components.css`.

## 6. Fonts

Self-host WOFF2 subsets wherever possible:

| Family            | Weights     | Subsets          | Licence |
| ----------------- | ----------- | ---------------- | ------- |
| Manrope           | 600/700/800 | Latin + Cyrillic | OFL     |
| IBM Plex Sans     | 400/500/600 | Latin + Cyrillic | OFL     |
| IBM Plex Mono     | 400/500     | Latin + Cyrillic | OFL     |
| Saira Stencil One | 400         | Latin only       | OFL     |

Google Fonts references:

- <https://fonts.google.com/specimen/Manrope>
- <https://fonts.google.com/specimen/IBM+Plex+Sans>
- <https://fonts.google.com/specimen/IBM+Plex+Mono>
- <https://fonts.google.com/specimen/Saira+Stencil+One>

Do not use Space Grotesk, Anton or Special Elite for Russian. They have no
Cyrillic coverage.

Use `font-display: swap`. Preload the display and body faces if the deck is served
from a fast host; otherwise let the browser load them normally.

## 7. Component notes

### Grid

- 12 columns, 24 px gap, 80 px left/right.
- Vertical lines `--line-soft`, opacity 0.13 in Versatile.
- Top/bottom rules at the grid top/bottom.
- `aria-hidden="true"`.
- Do not use a 40 px background grid or diagonal scratches.

### Rails

- 18 px IBM Plex Mono, uppercase, 0.08em.
- Top: deck name left, lecture/slide right.
- Bottom: identifier left, date/revision right.
- Use `--text-muted`; strong items `--text-primary`.
- Hide reveal.js's default slide number.

### Status rail

- 14 px IBM Plex Mono, uppercase, 0.06em, `--text-secondary`.
- 1 px top border `--line-soft`.
- Orange 5 px square at the start.
- 4–6 real metadata items, no fake telemetry, no metrics.
- Use `aria-label` for the rail; the items can be plain spans.
- This is chrome, not data.

### Terminal

- `--bg-panel`, 1 px `--line-strong`, no radius.
- Header 15 px mono, `--text-panel-muted`, 1 px bottom border.
- Code 22 px mono, 1.55 line height.
- Footer 14 px mono, cursor + label.
- Use `--code-value` for JSON values; `--text-muted` on panel is too low
  contrast for essential code.
- No horizontal scroll on the TV; wrap or split.

### Callout

- 2 px left accent border, `--accent-soft` background, 28 px text.
- No radius, no shadow.

### Note

- 16 px IBM Plex Mono, uppercase, 0.08em, `--text-secondary`.
- One statement only.

### Process grid

- 2 × 2, 1 px borders, no radius, 220 px min-height.
- Number 15 px mono accent; headline 30 px Manrope; body 26 px.
- Inline code 19 px mono.
- Filled/hollow 12 px square for allowed/blocked.
- Split to a vertical flow if the text grows.

### QR

- Use the local `qrcode` package; no external QR API.
- `data-type="qrcode"` + `data-qr` or `src`; generate a real PNG/SVG.
- Light panel `#f1f3f4`, dark modules.
- 240 × 240 px in Versatile; caption 14 px mono.
- Alt text: `QR code to ...`.
- Do not generate a fake QR pattern.

## 8. Plugins

### Chalkboard / custom controls

The chosen design does not use them. The old bottom-left Nerd Font controls would
clash with the rails. Recommended:

- remove them from the default deck, or
- keep them behind a `tools` flag and restyle to 1px line icons/mono labels.

If removed, also remove the old `path`/global side effects and the vendored CSS.

### Mermaid

- Lazy-load only when `.mermaid` exists.
- `securityLevel: 'strict'`.
- Dark theme using the semantic tokens; thin lines, mono labels, no shadow.
- Accent only the highlighted path.
- Do not load the 2.9 MB bundle globally.

### Highlight.js

- Keep the reveal.js highlight plugin or a custom core build.
- Theme code with `--code-*` tokens.
- No rounded corners.
- Line numbers optional; keep 22 px code on the TV.
- Do not let the old Tokyo Night purple palette return.

### Search / zoom / math

- Search and zoom are optional. If enabled, style the search box with tokens.
- Math is not part of the default; if a talk needs it, add KaTeX locally, not a
  remote CDN.
- Test the search overlay against the dark theme.

### Speaker notes

Keep reveal.js notes. The speaker view is a separate utility UI; it does not need
the deck chrome.

### PDF

- Use `?print-pdf`.
- 1600 × 900 → 16:9 pages.
- Print backgrounds; check rails, QR, code panels and the grid.
- Disable motion; ensure no fragments are hidden in print unless intended.

## 9. Accessibility

- Set `lang="ru"` for Russian decks.
- `aria-hidden="true"` on the grid and decorative stamps.
- Alt text on QR images.
- Keyboard focus ring in accent.
- `prefers-reduced-motion`: no cursor blink, no transitions.
- No colour-only meaning (filled/hollow square, labels, text).
- Contrast: body ≥ 4.5:1; TV-safe sizes from [readability.md](readability.md).
- Do not put essential text over the grid at low contrast.
- Test with the actual 60-inch TV.

## 10. QA checklist

- [ ] 1600 × 900, 16:9.
- [ ] 12 columns aligned to 80 px / 24 px.
- [ ] No 40 px texture grid, no diagonal scratches.
- [ ] Cover, API and CORS match the reference PNGs.
- [ ] API body 32 px; CORS body 26 px; code 22/19 px.
- [ ] Status rail 14 px mono, not stencil.
- [ ] Russian headlines render in Manrope; body in IBM Plex.
- [ ] No stencil/typewriter Russian.
- [ ] Code panel values use `--code-value` ≥ 4.5:1.
- [ ] QR scans from the TV at 4–6 m.
- [ ] No overflow, no scrollbars.
- [ ] PDF export includes all content.
- [ ] Speaker notes work.
- [ ] Reduced motion works.
- [ ] Full deck at 6 m back row is readable; dense slides are split.

## 11. Implementation order

1. Tokens, fonts, base styles.
2. Grid, rails, status rail.
3. Cover, API, CORS.
4. Promise, section divider, data table, error handling, loading states, closing.
5. Full uidev-14 content, splitting dense slides.
6. TV/PDF/speaker-notes QA.

## 12. Open decisions

- Keep default controls hidden, or style thin accent arrows?
- Remove chalkboard/custom controls, or keep behind a flag?
- Keep search/zoom? Math?
- Self-host fonts vs Google Fonts fallback.
- Keep Tailwind for content utilities, or rely on the custom CSS system?
- Transition `fade` vs `none`.
- How much of the uidev-14 deck to include in the first release.

## 13. Do not

- Do not start from the Tokyo Night theme.
- Do not use a 40 px texture grid or diagonal scratches.
- Do not use Space Grotesk/Anton/Special Elite for Russian.
- Do not hardcode colours in components.
- Do not shrink below the TV-safe sizes.
- Do not use the status rail as data.
- Do not use rounded cards, shadows, gradients, neon or glass.
- Do not re-enable the old bottom-left custom controls unchanged.
