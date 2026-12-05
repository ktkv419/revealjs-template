> Historical design reference. The current system lives in
> [`index.html`](../../index.html); see [`docs/AUTHORING.md`](../AUTHORING.md).

# References

## Design lab

The visual exploration lives outside the reveal.js template:

`/Users/pasha/Code/projects/revealjs-design-lab`

Git tags:

| Tag                   | Meaning                           |
| --------------------- | --------------------------------- |
| `best-e1`             | earlier known-good fallback       |
| `chosen-versatile-v1` | Versatile before the TV-safe pass |
| `chosen-versatile-tv` | **current chosen design**         |
| `round-07`            | TV-safe readability round         |
| `round-06`            | Versatile vs Designer comparison  |
| `round-05`            | G1–G4 style matrix on API/CORS    |

Key files in the lab:

- `round7.html` / `round7.css` — TV-safe Versatile source frames
- `round6.html` / `round6.css` — Versatile vs Designer
- `round5.html` / `round5.css` — G1–G4 style matrix
- `readability.md` — lab readability notes
- `screens/` — all full-size PNGs and contact sheets

## Reference images in this folder

- [Chosen cover](reference/chosen-cover.png)
- [Chosen API](reference/chosen-api.png)
- [Chosen CORS](reference/chosen-cors.png)
- [TV readability before/after](reference/readability-60-inch-tv.png)
- [Versatile vs Designer](reference/versatile-vs-designer.png)
- [Real uidev-14 content](reference/real-content-uidev-14.png)
- [Original uidev-14 cover](reference/source-uidev-14-cover.png)
- [Original uidev-14 API](reference/source-uidev-14-api.png)
- [Original uidev-14 CORS](reference/source-uidev-14-cors.png)

The full-size chosen frames are 1600 × 900. Use them for visual comparison, not
as images inside the deck.

## Source content

Old Russian lecture:

<https://ktkv-presentations.github.io/uidev-14>

Sections used in the current handoff:

- `Fetch` cover + QR to `uidev-15`
- `API` + JSON response
- `CORS / Как это работает`

The rest of the old deck is the content source for Promise, async, error
handling, loading states and the closing.

The old deck is Russian. Keep the language and verify Cyrillic rendering.

## Conceptual brief

The root design brief remains:

[`DESIGN.md`](../../DESIGN.md)

It defines Technical Modernism / Engineering-Driven Digital Brutalism. This
folder is the concrete chosen implementation spec, not a replacement for the
conceptual brief.

## Fonts

| Family            | Source                                                | Licence | Cyrillic |
| ----------------- | ----------------------------------------------------- | ------- | -------- |
| Manrope           | <https://fonts.google.com/specimen/Manrope>           | OFL     | yes      |
| IBM Plex Sans     | <https://fonts.google.com/specimen/IBM+Plex+Sans>     | OFL     | yes      |
| IBM Plex Mono     | <https://fonts.google.com/specimen/IBM+Plex+Mono>     | OFL     | yes      |
| Saira Stencil One | <https://fonts.google.com/specimen/Saira+Stencil+One> | OFL     | **no**   |

Do not use:

- **Space Grotesk** — no Cyrillic.
- **Anton** — no Cyrillic.
- **Special Elite** — no Cyrillic (lab-only typewriter accent).
- **Oswald** — Cyrillic, but only used in the archived G3 editorial experiment.

## Other assets

- **QR**: local generation via the `qrcode` package; the reference QR points to
  `https://ktkv-presentations.github.io/uidev-15`.
- **reveal.js**: MIT, <https://revealjs.com>.
- **highlight.js**: BSD-3-Clause.
- **Mermaid**: MIT, if diagrams are used.
- **Fira Code**: not part of the new design; the old template used it for code.
  The new design uses IBM Plex Mono for code and labels.

## Screenshot method

The reference PNGs were produced with headless Chrome at:

- viewport **1600 × 900**
- device scale factor 1
- local static server on port 8770
- Puppeteer `element.screenshot()` for exact 1600 × 900 frames

Contact sheets are review indexes, not deck assets.

## Archived directions

These are intentionally not part of the current implementation:

- **Designer mode** — larger cover, ghost numbers, asymmetric API, vertical CORS
  flow. Tagged in the lab; may return as a one-off mode later.
- **G3 Editorial** — Oswald + typewriter + halftone + torn strip.
- **P1 Xerox** — paper/zine edition.
- **P2 Terminal** — full CRT/terminal edition.
- **E2 Decor** — data-as-decoration cover.

The chosen design keeps only small terminal accents (prompt, cursor, mono status)
and G1-level texture. Do not re-introduce the archived full themes.
