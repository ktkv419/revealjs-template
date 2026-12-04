# reveal.js template

A modern, batteries-included [reveal.js](https://revealjs.com) template with a
Tokyo Night theme. It is built with Vite, ships its fonts locally, and keeps the
same visual design as the original `revealjs-template`.

![Example](.repo/images/showcase.png)

[Live demo](https://ktkv419.github.io/revealjs-template/) ·
[MIT licensed](LICENSE)

> **Design status:** the layout and Tokyo Night palette are intentionally
> unchanged. The next design pass will land separately.

## What is inside

- **reveal.js 6** loaded as an npm dependency, not a vendored copy.
- **Vite 8** for the dev server, HMR and production builds.
- **Tailwind CSS 4** compiled at build time. No `cdn.tailwindcss.com` script.
- **Tokyo Night** theme with the original heading colors, justified text,
  slide numbers and bordered callouts.
- **Local fonts**: Ubuntu Nerd Font in WOFF2 plus Fira Code from Fontsource.
- **Lazy Mermaid 12**. Decks without diagrams never download Mermaid.
- **Local QR codes** with the `qrcode` package. No external QR API.
- **Chalkboard** and **custom controls** kept from the original template.
- **Search**, **zoom**, **speaker notes**, **markdown**, **PDF export** and
  **lightbox** support from reveal.js.
- ESLint, Prettier, GitHub Actions CI and a GitHub Pages deploy workflow.

## Requirements

- Node.js **22.12 or newer** (use `nvm use` or `fnm use`; `.nvmrc` is included)
- npm 10 or newer

## Quick start

```bash
npm install
npm run dev
```

Open <http://localhost:8000>.

```bash
npm run build     # production build in dist/
npm run preview   # preview the production build
npm run lint      # ESLint
npm run format    # Prettier write
npm run check     # lint + format check + build
```

## Project structure

```text
index.html                  Slide content and page metadata
src/main.js                 reveal.js initialization and plugin config
src/styles/tokyo-night.css  Theme and design tokens
src/styles/fonts.css        Self-hosted font faces
src/styles/chalkboard-overrides.css  reveal.js 6 chalkboard compatibility
src/styles/tailwind.css     Tailwind entry point
src/plugins/qrcode.js       Local QR generation plugin
src/plugins/mermaid.js      Lazy Mermaid plugin
src/vendor/                 Pristine chalkboard and custom-controls plugins
src/assets/fonts/ubuntu/    WOFF2 Nerd Font files
public/img/                 Chalkboard board, marker, chalk and eraser assets
```

Edit `index.html` for slides. Edit `src/main.js` for reveal.js and plugin
configuration. Edit `src/styles/tokyo-night.css` for the visual theme.

## Writing slides

Slides are plain HTML. A minimal deck looks like this:

```html
<section>
  <h1>Hello</h1>
  <p>This is a slide.</p>
</section>
```

Vertical slides nest `<section>` elements. Fragments use `class="fragment"`.
Auto-animate uses `data-auto-animate`. Markdown slides use
`<section data-markdown>`.

### Code

Code blocks are highlighted by highlight.js:

```html
<pre><code data-trim data-noescape>
const answer = 42
</code></pre>
```

Add `data-line-numbers` to show line numbers. Add
`data-line-numbers="3-5"` to highlight a range. Inline code is highlighted
when you add a language class:

```html
<code class="js">const answer = 42</code>
```

### Mermaid

Wrap a diagram in `.mermaid`:

```html
<div class="mermaid">graph TD A[Start] --> B[Finish]</div>
```

Mermaid is only downloaded when at least one `.mermaid` element exists. The
default security level is `strict`; override it with `mermaid.securityLevel`
in `src/main.js` only if you trust the diagram source.

### QR codes

Add `data-type="qrcode"` to an image. The image `src` (or `data-qr`) is the
value to encode:

```html
<img src="https://revealjs.com" alt="QR code linking to revealjs.com" data-type="qrcode" />
```

By default the code uses light modules on the dark slide background, matching
the original template. For a standard dark-on-light code, add
`data-qr-invert="false"`. You can also set `data-qr-width`, `data-qr-dark` and
`data-qr-light`.

### Chalkboard

- `B` toggles the chalkboard.
- `C` toggles the notes canvas.
- `DEL` clears the canvas.
- The color palette and board controls are on the edges of the slide.
- The first swatch is the visible foreground color; the background-colored
  swatch is last so the first stroke is never invisible.
- The eraser radius is kept in slide space, so it stays consistent when the
  window is resized.

### Keyboard and navigation

| Action          | Shortcut                           |
| --------------- | ---------------------------------- |
| Next / previous | Arrow keys, space                  |
| Overview        | `O` or `Esc`                       |
| Speaker notes   | `S`                                |
| Fullscreen      | `F`                                |
| Search          | `Ctrl`/`Cmd` + `Shift` + `F`       |
| Zoom            | `Alt`/`Ctrl` + click               |
| PDF export      | open `?print-pdf` and print to PDF |

## Customization

### Theme tokens

The palette lives at the top of `src/styles/tokyo-night.css`:

```css
:root {
  --tn-bg: #1a1b26;
  --tn-fg: #c0caf5;
  --tn-red: #ff757f;
  /* ... */
}
```

Change those values to recolor the deck. The rest of the theme reads from
these tokens.

### Tailwind

Tailwind utilities work in `index.html`:

```html
<div class="grid grid-cols-2 gap-8">
  <div>Left</div>
  <div>Right</div>
</div>
```

Preflight is intentionally not imported so it cannot reset reveal.js styles.
The template still provides the original `border-r`, `border-y`, etc. callout
classes; they are defined in the theme, not Tailwind.

### Fonts

The template uses Ubuntu Nerd Font for text and Fira Code for code. The Nerd
Font files are the same faces as the original template, converted to WOFF2.
To swap fonts, update `src/styles/fonts.css` and the `--r-main-font` /
`--r-code-font` variables.

### Lightbox

reveal.js 6 includes a lightbox. Add `data-preview-image` to an image to open
it full-screen:

```html
<img src="diagram.png" alt="System diagram" data-preview-image />
```

Use `data-preview-video` for video files.

### Math

Math is not enabled by default because reveal.js loads KaTeX from a CDN. To
enable it, install KaTeX and add the plugin in `src/main.js`:

```bash
npm install katex
```

```js
import RevealMath from 'reveal.js/plugin/math'

// Add RevealMath.KaTeX to the plugins array and configure a local path.
```

## Notes

- Scroll view is disabled by default (`scrollActivationWidth: null`). reveal.js
  6.0.2 can throw a background-creation error on narrow screens during startup;
  remove that option once the upstream race is fixed if you want scroll view.
- QR codes default to the original light-on-dark style. Use
  `data-qr-invert="false"` for a standard dark-on-light code.
- `window.Reveal` is exposed for console access and inline scripts, matching
  the old UMD template.

## Troubleshooting

### The dev server will not start

Check your Node version with `node -v`. reveal.js 6 needs Node 22.12 or newer.
If you use `nvm` or `fnm`, run `nvm use` or `fnm use` in the repository root.

### PDF export is blank

Open the deck with `?print-pdf`, wait for the fonts and diagrams to finish
loading, then use the browser's print dialog and choose "Save as PDF". Do not
use a shortcut that prints before reveal.js has applied the print layout.

### Inline code is not highlighted

Add the language class to the element:

```html
<code class="js">const answer = 42</code>
```

### Icons show as empty boxes

The template uses Ubuntu Nerd Font. If the font fails to load, check
`src/styles/fonts.css` and confirm the WOFF2 files exist in
`src/assets/fonts/ubuntu/`.

## Deployment

The included workflow builds the deck and deploys `dist/` to GitHub Pages.
In the repository settings, set **Pages → Build and deployment → Source** to
**GitHub Actions**, then push to `main`.

For other static hosts, run `npm run build` and upload `dist/`. The Vite base
is relative, so the build works from a subdirectory.

### Dependabot

Patch and minor dependency updates are auto-merged after CI passes. Major
updates are left open for manual review. The automation lives in
`.github/workflows/dependabot-auto-merge.yml`.

## Migration notes

This rewrite replaces the old Gulp/reveal.js 5.1 setup:

- reveal.js 5.1 → 6.0
- Gulp + Rollup + Babel → Vite
- Tailwind CDN → Tailwind 4 build
- bundled Mermaid 10.8 (2.9 MB, always loaded) → Mermaid 12 (lazy)
- external QR API → local QR generation
- 39 MB of TTF fonts → 5.4 MB of WOFF2 fonts
- inline plugin globals → explicit module setup in `src/main.js`
- reveal.js 6 removed the `.overlay` rules the chalkboard relied on; the
  template supplies them in `chalkboard-overrides.css` so the vendor plugin
  stays pristine and can be replaced with a newer release
- no tests → CI build, lint and format checks

## Credits

- [reveal.js](https://reveal.js) by Hakim El Hattab
- [Tokyo Night](https://github.com/folke/tokyonight.nvim) colors
- [reveal.js-plugins](https://github.com/rajgoel/reveal.js-plugins) by Asvin Goel
- [Nerd Fonts](https://www.nerdfonts.com)
- [Fira Code](https://github.com/tonsky/FiraCode)

See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for license details.

## License

MIT. See [LICENSE](LICENSE).
