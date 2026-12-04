# Content source — uidev-14

The chosen screens use real content from the old Russian lecture:

<https://ktkv-presentations.github.io/uidev-14>

Keep the language Russian. Verify Cyrillic rendering in Manrope and IBM Plex.

## Locked screens

### 1. Cover / FETCH

- Kicker: `UI DEV / 14`
- Title: `FETCH`
- Subtitle: `API, JSON, асинхронность`
- Lead: `Разбираем Fetch API: запросы, ответы и ошибки.`
- Dimension: `UI DEV / 2026`
- Stamp: `FETCH / API`
- QR: `https://ktkv-presentations.github.io/uidev-15`
- Top rail: `TECHNICAL MODERNISM` / `UI DEV / 14` / `01 / 05`
- Status rail: `SYS/14 / FETCH / API / JSON / ASYNC / CORS`
- Bottom rail: `FETCH / API` / `2026` / `REV 2.0`

### 2. API

- Kicker: `01 / API`
- Title: `API`
- Subtitle: `Application Programming Interface`
- Prompt: `$ fetch /api --json`
- Stamp: `API / JSON`
- Definition:

  > это набор правил и протоколов, которые позволяют различным программам
  > общаться друг с другом

- Callout:

  > **Web API** — это API, доступный через интернет по протоколу HTTP

- Note:

  > Обмен данными происходит при помощи JSON формата

- JSON response:

```json
{
  "id": 1,
  "title": "Заголовок поста",
  "body": "Текст поста",
  "userId": 1
}
```

- Terminal head: `JSON / RESPONSE` / `200 OK`
- Terminal foot: `JSON / APPLICATION`
- Top rail: `TECHNICAL MODERNISM` / `UI DEV / 14` / `02 / 05`
- Status rail: `SYS/14 / API / JSON / HTTP / 200`
- Bottom rail: `API / JSON` / `2026-04-12` / `REV 2.0`

### 3. CORS

- Kicker: `03 / CORS`
- Title: `КАК ЭТО РАБОТАЕТ`
- Prompt: `$ cors --trace`
- Stamp: `CORS / 03`

| Step | Label           | Headline            | Body                                                                            |
| ---- | --------------- | ------------------- | ------------------------------------------------------------------------------- |
| 01   | `БРАУЗЕР`       | `Отправляет запрос` | `с заголовком Origin: https://mysite.com`                                       |
| 02   | `СЕРВЕР`        | `Отвечает`          | `с заголовком Access-Control-Allow-Origin`                                      |
| 03   | `РАЗРЕШЕНО`     | `OK`                | `Access-Control-Allow-Origin: https://mysite.com` + `Браузер пропускает ответ.` |
| 04   | `ЗАБЛОКИРОВАНО` | `НЕТ`               | `Заголовок отсутствует или содержит другой origin — браузер блокирует ответ.`   |

- Allowed mark: filled orange 12 px square.
- Blocked mark: hollow muted 12 px square.
- Top rail: `TECHNICAL MODERNISM` / `UI DEV / 14` / `04 / 05`
- Status rail: `SYS/14 / CORS / ORIGIN / HTTP / ACL`
- Bottom rail: `CORS / ORIGIN` / `2026-04-12` / `REV 2.0`

## Rest of the lecture

The old deck is the content source for the remaining archetypes:

1. Fetch / QR
2. API
3. JSON
4. HTTP client
5. Postman
6. Bruno
7. Fetch
8. Асинхронность
9. Promise
10. Асинхронные функции
11. Response
12. Обработка ошибок
13. Обработка ошибок методами Promise
14. try-catch-finally
15. Рендер данных
16. Состояния при загрузке
17. Индикатор загрузки
18. Skeleton-загрузка
19. CORS
20. Почему браузер блокирует?
21. Как это работает
22. Preflight-запрос
23. Что делать с CORS?

Do not copy the old visual layout. Map each section to an archetype in
[slide-archetypes.md](slide-archetypes.md). Split dense sections rather than
shrinking the type.
