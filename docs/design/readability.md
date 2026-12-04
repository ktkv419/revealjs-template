# Readability — 60-inch classroom TV

## Target

- Display: **60-inch 16:9 TV**
- Physical screen: ~**1328 × 747 mm**
- Design canvas: **1600 × 900**
- Physical scale: **1 design px ≈ 0.83 mm**
- Typical viewing: **4 m** middle row, **6 m** back row
- Goal: essential text comfortable at 6 m; metadata still legible at 4 m

Angular size approximation:

```text
arcmin ≈ (text height / viewing distance) × 3437.75
```

A comfortable target for body text is roughly **12–15 arcmin** at the back row.
Decorative chrome can be smaller, but it must not carry essential information.

## Type sizes: current vs TV-safe

| Element     | Current |   TV-safe | mm on TV (current → TV-safe) |        @ 4 m |        @ 6 m |
| ----------- | ------: | --------: | ---------------------------: | -----------: | -----------: |
| API body    |   25 px | **32 px** |                  20.8 → 26.6 | 17.8 → 22.8′ | 11.9 → 15.2′ |
| API code    |   19 px | **22 px** |                  15.8 → 18.3 | 13.6 → 15.7′ |  9.0 → 10.5′ |
| CORS body   |   20 px | **26 px** |                  16.6 → 21.6 | 14.3 → 18.5′ |  9.5 → 12.4′ |
| CORS code   |   16 px | **19 px** |                  13.3 → 15.8 | 11.4 → 13.6′ |   7.6 → 9.0′ |
| API note    |   12 px | **16 px** |                  10.0 → 13.3 |  8.6 → 11.4′ |   5.7 → 7.6′ |
| Status rail |   11 px | **14 px** |                   9.1 → 11.6 |  7.8 → 10.0′ |   5.2 → 6.7′ |
| Top rail    |   18 px |     18 px |                         14.9 |        12.8′ |         8.6′ |

### Verdict

- Current is **fine at 4 m**, but **borderline at 6 m**.
- CORS body and CORS inline code are the weakest essential text.
- The status rail is chrome only; 14 px mono is acceptable even though it is
  below the body target.
- The TV-safe scale is now the default for Versatile.

## Contrast

Measured on the chosen palette:

| Pair                           |   Ratio | Verdict                      |
| ------------------------------ | ------: | ---------------------------- |
| Primary `#F1F3F4` on canvas    | 17.81:1 | excellent                    |
| Secondary `#B9C1C8` on canvas  | 10.88:1 | excellent                    |
| Muted `#737F89` on canvas      |  4.84:1 | passes for metadata          |
| Accent `#FF633D` on canvas     |  6.71:1 | passes                       |
| Primary `#F1F3F4` on panel     | 15.58:1 | excellent                    |
| Secondary `#B9C1C8` on panel   |  9.52:1 | excellent                    |
| Muted `#737F89` on panel       |  4.23:1 | **avoid for essential text** |
| Panel-muted `#8A96A0` on panel |  5.74:1 | use for terminal chrome      |
| Code value `#9AA5CE` on panel  |  7.14:1 | use for JSON values          |
| Accent on callout              |  5.93:1 | passes                       |

**Rule:** `--text-muted` is for non-essential canvas metadata. On `--bg-panel`,
use `--text-panel-muted` or `--code-value`.

## Density rules

The TV-safe scale costs space. Do not compensate by shrinking.

- API: one code block (6–10 lines), one definition (≤3 lines), one callout
  (≤3 lines), one note.
- CORS: four steps, 2–3 lines each.
- Promise: three states + three methods, 1–2 lines each.
- Data: five rows maximum.
- If content does not fit, split the slide.
- Keep body line length to 45–60 characters; 70 maximum.
- Avoid more than one primary message per slide.

## Font rules for readability

- Russian headlines: **Manrope** only.
- Body: **IBM Plex Sans**.
- Code/labels/status: **IBM Plex Mono**.
- Stencil/typewriter: Latin-only accents; never Russian body text.
- Body weight 400 is acceptable at these sizes; use 500 for emphasis, not
  whole paragraphs.
- Do not use all-caps for paragraphs.
- Do not justify text.
- Do not put body text over the grid at low opacity; the grid is decorative and
  must not reduce contrast.

## Test protocol

Before shipping a deck:

1. Render at **1600 × 900** and inspect at 100%.
2. View the actual 60-inch TV from 4 m and 6 m.
3. Check that API body, CORS body, code and notes are readable at 6 m.
4. Check that the status rail is legible but clearly secondary.
5. Check that no line exceeds ~70 characters.
6. Check contrast with a tool; body text ≥ 4.5:1.
7. Check that no essential text is below the TV-safe sizes.
8. If a slide fails, split it — do not reduce the type.

Reference sheet:

[TV readability before/after](reference/readability-60-inch-tv.png)
