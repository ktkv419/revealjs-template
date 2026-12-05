# Technical Modernism — design handoff

> **Historical archive.** This folder records the original design exploration.
> The shipped implementation is [`index.html`](../../index.html); it uses generic
> layout presets instead of the `slide-api`-style archetypes shown here. The
> references to `uidev-14` below describe the original lecture used as design
> source; that deck is not part of this repository. See the root
> [`README.md`](../../README.md) and [`docs/AUTHORING.md`](../AUTHORING.md) for
> the current architecture and authoring contract.

- **Status:** historical design archive; implementation completed in this repository.
- **Chosen direction:** **Versatile / TV-safe** — G1 texture with small G4 terminal accents.
- **Archived:** Designer mode (one-off speech variant).
- **Target display:** 60-inch 16:9 TV, typical classroom, 4–6 m viewing distance.

This folder is the original implementation handoff for the reveal.js template.
It describes the visual system, the chosen screens, the TV-safe type scale, the
tokens, the components and the original reveal.js integration plan.

No reveal.js code has been changed by the design work. The design lab remains the
visual source of truth:

`/Users/pasha/Code/projects/revealjs-design-lab`

The design lab is tagged:

- `best-e1` — earlier known-good fallback
- `chosen-versatile-v1` — pre-TV-safe Versatile
- `chosen-versatile-tv` — **current choice**
- `round-07` — TV-safe readability round

## Read this first

| Document                                   | What it covers                                                        |
| ------------------------------------------ | --------------------------------------------------------------------- |
| [design-system.md](design-system.md)       | Tokens, grid, typography, chrome, components, rules                   |
| [slide-archetypes.md](slide-archetypes.md) | Cover, API, CORS and the rest of the slide library                    |
| [content-uidev-14.md](content-uidev-14.md) | Exact Russian copy for the locked screens and the rest of the lecture |
| [readability.md](readability.md)           | 60-inch TV math, type sizes, contrast, density rules                  |
| [implementation.md](implementation.md)     | reveal.js config, CSS architecture, plugins, QA                       |
| [references.md](references.md)             | Source deck, lab files, fonts, licenses, screenshots                  |

## The design in one paragraph

A near-black engineering document with off-white type, thin construction lines and a
single industrial-orange signal. The layout is a strict 12-column grid with 80 px
outer margins and 24 px gutters. Technical metadata is set in IBM Plex Mono;
headlines use Manrope for Cyrillic support; stamps and kickers use Saira Stencil One
as a Latin-only accent. Content is readable on a 60-inch TV from the back of a normal
classroom: API body 32 px, CORS body 26 px, code 22/19 px, status chrome 14 px.

The deck should feel like an internal presentation system from a serious engineering
organization — not a cyberpunk poster, not a generic corporate template, and not a
terminal emulator.

## Non-negotiable constraints

- **1600 × 900** design canvas, 16:9.
- **12 columns**, 80 px left/right margins, 24 px gutters.
- **No 40 px background texture grid.** The grid must share the same origin as the content.
- **No diagonal scratch texture.** It reads as drifting grid lines.
- **No rounded cards, gradients, neon, glass or glow.**
- **No hardcoded colours in components.** Every colour comes from a semantic token.
- **Russian headlines use Manrope.** Space Grotesk, Anton and Special Elite have no Cyrillic.
- **Stencil/typewriter fonts are Latin-only accents.** Never use them for Russian body text.
- **Status lines are design chrome, not data.** They carry real system/deck metadata only.
- **Do not shrink below the TV-safe sizes.** Split dense slides instead.

## Reference images

- [Chosen cover](reference/chosen-cover.png)
- [Chosen API](reference/chosen-api.png)
- [Chosen CORS](reference/chosen-cors.png)
- [TV readability before/after](reference/readability-60-inch-tv.png)
- [Versatile vs Designer](reference/versatile-vs-designer.png)
- [Real uidev-14 content](reference/real-content-uidev-14.png)
- [Original uidev-14 cover](reference/source-uidev-14-cover.png)
- [Original uidev-14 API](reference/source-uidev-14-api.png)
- [Original uidev-14 CORS](reference/source-uidev-14-cors.png)

## Source content

The selected screens use real content from the old Russian lecture:

<https://ktkv-presentations.github.io/uidev-14>

The original handoff covered:

- `FETCH` cover with a QR to `uidev-15`
- `API` + JSON response code
- `CORS / Как это работает` process slide

The rest of the old deck (Promise, async, error handling, loading states) is the
source for the remaining slide archetypes.

## Original handoff checklist

This checklist was completed during the original implementation and is kept for
historical context.

1. Read [design-system.md](design-system.md) and [readability.md](readability.md).
2. Read [implementation.md](implementation.md) for the reveal.js config and CSS structure.
3. Use the reference PNGs to check visual fidelity.
4. Implement the theme and the first three slides (cover, API, CORS).
5. Validate on a 1600 × 900 screen and a 60-inch TV at 4–6 m.
6. Expand the lecture content, splitting dense slides where needed.

Do not start from the existing Tokyo Night theme. The visual language is a full
replacement; the technical Vite/reveal.js foundation can be reused.
