# Slide archetypes

The deck is a library of a few reusable compositions, not a collection of one-off
layouts. The first three are visually locked in the design lab; the rest are
implementation targets that follow the same system.

Every slide uses:

- the 1600 × 900 canvas and 12-column grid;
- the top rail and bottom rail;
- the status rail;
- Manrope for display, IBM Plex Sans for body, IBM Plex Mono for metadata;
- TV-safe sizes from [design-system.md](design-system.md).

## 1. Cover

Purpose: establish the lecture identity and the QR destination.

```text
┌ 80 ─────────────────────────────────────────────────────── 80 ┐
│ TECHNICAL MODERNISM                      UI DEV / 14   01/05 │
│ ■ SYS/14 / FETCH / API / JSON / ASYNC / CORS                  │
│                                                                │
│  UI DEV / 14                    ┌─ SCAN / NEXT ─────────────┐ │
│  FETCH                          │  [ QR 240 × 240 ]         │ │
│  API, JSON, асинхронность       │  UIDEV-15       SYS-14    │ │
│  ─────                          └───────────────────────────┘ │
│  Разбираем Fetch API:                                          │
│  запросы, ответы и ошибки.                                     │
│  ├──── UI DEV / 2026 ────┤                                     │
│  [ FETCH / API ]                                               │
│                                                                │
│ FETCH / API                                    2026   REV 2.0 │
└────────────────────────────────────────────────────────────────┘
```

- 8/4 split: copy left, QR right.
- Title **164 px** Manrope 800.
- Subtitle **34 px** IBM Plex Sans.
- Lead **32 px**, max-width 620 px.
- Accent line 96 × 2 px.
- QR 240 × 240 px, light surface, caption 14 px mono.
- One stamp.
- No ghost numbers in Versatile.

## 2. Section divider

Purpose: mark a change in narrative.

```text
┌ 80 ─────────────────────────────────────────────────────── 80 ┐
│ rails / status                                                │
│                                                                │
│  01                         SECTION 01 / STRUCTURE            │
│  (outlined, 320 px)         STRUCTURE                         │
│                             ─────                             │
│                             one supporting line               │
│                                                                │
│                                        12 COL / 80 PX MARGIN │
│                                        24 PX GUTTER / 8 BASE │
│ rails                                                          │
└────────────────────────────────────────────────────────────────┘
```

- Huge outlined number: 320–360 px Manrope 800, transparent fill,
  1 px `--line-strong` stroke.
- Title 128 px Manrope 800.
- Supporting line 32 px, one sentence.
- Metadata stack at bottom right, 14–16 px mono.
- No cards, no images, no more than one accent rule.

## 3. API / code slide

Purpose: explain an API concept with one JSON example and one definition.

```text
┌ 80 ─────────────────────────────────────────────────────── 80 ┐
│ rails / status                                                │
│ $ fetch /api --json                                           │
│ 01 / API                                                      │
│ API                                                           │
│ Application Programming Interface                             │
│                                                               │
│ ┌─ JSON / RESPONSE ─────────────────┐  definition (3 lines)   │
│ │ {                                 │  ┌─ Web API callout ───┐ │
│ │   "id": 1,                        │  │ ...                  │ │
│ │   "title": "Заголовок поста",     │  └──────────────────────┘ │
│ │   ...                             │  note (1–2 lines)         │
│ └───────────────────────────────────┘                           │
│ rails                                                          │
└────────────────────────────────────────────────────────────────┘
```

- 7/5 split. Code panel left, text right.
- Kicker 18 px stencil; title 96 px Manrope 800.
- Subtitle 30 px IBM Plex Sans.
- Code 22 px mono, 6–10 lines max.
- Definition 32 px, max 3 lines.
- Callout 28 px, max 3 lines.
- Note 16 px mono, uppercase, one statement.
- One stamp (`API / JSON`).
- If the JSON grows beyond 10 lines, split the slide; do not shrink the code.

## 4. Promise / two-column concept

Purpose: explain a concept with two parallel groups.

```text
┌ 80 ─────────────────────────────────────────────────────── 80 ┐
│ rails / status                                                │
│ 02 / PROMISE                                                  │
│ PROMISE                                                       │
│ definition (1–2 lines, 30 px)                                 │
│                                                               │
│ СОСТОЯНИЯ PROMISE        │        ОСНОВНЫЕ МЕТОДЫ             │
│ pending                  │        .then(result => { ... })     │
│ ...                      │        ...                           │
│ rejected                 │        .finally(() => { ... })      │
│ rails                                                          │
└────────────────────────────────────────────────────────────────┘
```

- Title 64–76 px Manrope 800.
- Definition 30 px, max 2 lines.
- Two columns 6/6 with a 1 px vertical divider.
- Column headings 15 px mono, accent, uppercase.
- Items: 32 px mono term + 24–26 px body description.
- 3 items per column maximum.
- No cards; use horizontal rules between items.
- This is the clean content archetype: no grunge, no code panel, no ghost number.

## 5. CORS / process grid

Purpose: explain a four-step mechanism.

```text
┌ 80 ─────────────────────────────────────────────────────── 80 ┐
│ rails / status                                                │
│ $ cors --trace                                                │
│ 03 / CORS                                                     │
│ КАК ЭТО РАБОТАЕТ                                              │
│                                                               │
│ ┌ 01 / БРАУЗЕР ───────────┐ ┌ 02 / СЕРВЕР ────────────────┐  │
│ │ headline                 │ │ headline                    │  │
│ │ body / code              │ │ body / code                 │  │
│ ├ 03 / РАЗРЕШЕНО ─────────┤ ├ 04 / ЗАБЛОКИРОВАНО ──────────┤  │
│ │ OK                    ■  │ │ НЕТ                       □  │  │
│ │ header + explanation     │ │ explanation                 │  │
│ └──────────────────────────┘ └─────────────────────────────┘  │
│ rails                                                          │
└────────────────────────────────────────────────────────────────┘
```

- Title 64 px Manrope 800.
- 2 × 2 grid, 1 px borders, no radius.
- Cell min-height **220 px**.
- Number 15 px mono accent; headline 30 px Manrope 700; body 26 px;
  inline code 19 px.
- Allowed/blocked: filled/hollow 12 px square, not colour alone.
- One stamp (`CORS / 03`).
- If the text grows, use a vertical flow instead of four cramped cells.

## 6. Data table

Purpose: present real evidence without decorative charts.

```text
┌ 80 ─────────────────────────────────────────────────────── 80 ┐
│ rails / status                                                │
│ 04 / BUILD PROFILE                                            │
│ LESS WEIGHT. MORE SIGNAL.                                     │
│                                                               │
│ METRIC                 BEFORE        AFTER        DELTA       │
│ ───────────────────────────────────────────────────────────    │
│ Font payload           39.0 MB       5.4 MB       −86%        │
│ Mermaid bundle         2.9 MB        1.3 MB lazy  on demand   │
│ QR generation          external API  local        0 requests  │
│ rails                                                          │
└────────────────────────────────────────────────────────────────┘
```

- Title 64–76 px.
- Table full width; no vertical borders.
- Header 15 px mono, uppercase, muted.
- Rows 26–28 px; numbers 24–26 px mono, right-aligned.
- Accent only on the “after” column or the key delta.
- 5–6 rows maximum. More data → split into two slides.
- Source line in the bottom rail, not a footnote at 12 px.

## 7. Error handling / bad–good code

Purpose: show a common mistake and the better pattern.

```text
┌ 80 ─────────────────────────────────────────────────────── 80 ┐
│ rails / status                                                │
│ 05 / ERRORS                                                   │
│ НЕ НАДО                    │        ЛУЧШЕ ТАК                │
│ ┌ bad code panel ────────┐ │ ┌ good code panel ─────────────┐ │
│ │ ...                    │ │ │ ...                           │ │
│ └────────────────────────┘ │ └───────────────────────────────┘ │
│ one-line reason            │ one-line reason                   │
│ rails                                                          │
└────────────────────────────────────────────────────────────────┘
```

- Two 6-column code panels, or two stacked panels if the code is long.
- 22 px code; no more than 10 lines each.
- Bad/good labels 18 px mono, accent/muted.
- One-line reason under each panel, 24 px body.
- Highlight the changed lines with `--accent-soft`, not a red/green wash.

## 8. Loading states / three-state comparison

Purpose: show loading, success and error states of a UI.

```text
┌ 80 ─────────────────────────────────────────────────────── 80 ┐
│ rails / status                                                │
│ 06 / STATES                                                   │
│ ТРИ СОСТОЯНИЯ                                                 │
│                                                               │
│ ┌ LOADING ──────┐  ┌ SUCCESS ──────┐  ┌ ERROR ────────┐      │
│ │ ⏳             │  │ ✅             │  │ ❌             │      │
│ │ skeleton       │  │ data preview   │  │ message        │      │
│ └────────────────┘  └────────────────┘  └────────────────┘      │
│ rails                                                          │
└────────────────────────────────────────────────────────────────┘
```

- Three 4-column panels, 1 px borders, no radius.
- Panel headings 18 px mono.
- State glyphs are optional; the text must carry the meaning.
- Body 24–26 px.
- Use this only when the three states are genuinely parallel; otherwise split.

## 9. Closing / QR

Purpose: end the talk and hand over materials.

```text
┌ 80 ─────────────────────────────────────────────────────── 80 ┐
│ rails / status                                                │
│ END / SYS-01                    ┌─ SCAN / NEXT ─────────────┐ │
│ СПАСИБО                        │  [ QR 240 × 240 ]         │ │
│ Вопросы?                       │  UIDEV-15       SYS-14    │ │
│ ─────                          └───────────────────────────┘ │
│ Материалы и следующая лекция — по QR-коду.                    │
│ ├──── API / JSON / ASYNC / CORS ────┤                         │
│ [ END / SYS-14 ]                                              │
│ rails                                                          │
└────────────────────────────────────────────────────────────────┘
```

- Echo of the cover: 8/4 split, same QR size, same stamp language.
- Title 150–164 px Manrope 800.
- Subtitle 34 px.
- One lead line 32 px.
- QR real and scannable.
- No new visual ideas on the closing slide.

## Content rules

- One primary message per slide.
- Cover: title + one subtitle + one lead + QR.
- API: one code block + one definition + one callout + one note.
- CORS: four steps, 2–3 lines each.
- Promise: three states + three methods, 1–2 lines each.
- Data: five rows maximum.
- Closing: one statement + QR.
- If it does not fit at TV-safe sizes, split it. Never shrink.
