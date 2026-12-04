/*
 * Deck configuration is authored inside each deck's HTML:
 *
 *   <script type="application/json" id="deck-config">{ ... }</script>
 *
 * Everything else (deck code, tab title, theme outline, numbering, date, QR
 * captions) is derived from that block and from the slide structure.
 */

const FALLBACK_ID = 'presentation'

function asObject(value) {
  return value && typeof value === 'object' && !Array.isArray(value) ? value : {}
}

function asString(value, fallback = '') {
  return typeof value === 'string' && value.trim() ? value.trim() : fallback
}

export function padNumber(value, length = 2) {
  return String(value).padStart(length, '0')
}

export function currentIsoDate() {
  const date = new Date()
  return `${date.getFullYear()}-${padNumber(date.getMonth() + 1)}-${padNumber(date.getDate())}`
}

export function currentYear() {
  return String(new Date().getFullYear())
}

export function currentTimestamp() {
  const date = new Date()
  return `${date.getFullYear()}-${padNumber(date.getMonth() + 1)}-${padNumber(date.getDate())} ${padNumber(date.getHours())}:${padNumber(date.getMinutes())}`
}

export function deriveDeckCode(id) {
  const parts = String(id)
    .split(/[\\/_\s]+/)
    .flatMap((part) => part.split('-'))
    .filter(Boolean)

  if (parts.length === 0) return 'PRESENTATION'
  if (parts.length === 1) return parts[0].toUpperCase()

  const last = parts.at(-1)
  if (/^\d+$/.test(last)) {
    return `${parts.slice(0, -1).join('').toUpperCase()}/${last}`
  }

  return parts.map((part) => part.toUpperCase()).join('/')
}

export function displayDeckCode(code) {
  return String(code)
    .replace(/\s*\/\s*/g, ' / ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function readDeckConfig() {
  const element = document.getElementById('deck-config')
  let raw = {}

  if (element) {
    try {
      raw = asObject(JSON.parse(element.textContent || '{}'))
    } catch (error) {
      console.error('Unable to parse #deck-config', error)
    }
  }

  const id = asString(raw.id, asString(document.documentElement.dataset.deckId, FALLBACK_ID))
  const next = asObject(raw.next)
  const nextUrl = asString(next.url, asString(raw.next, ''))

  const config = {
    id,
    code: asString(raw.code, deriveDeckCode(id)),
    title: asString(raw.title),
    lang: asString(raw.lang, document.documentElement.lang || 'ru'),
    next: {
      label: asString(next.label),
      url: nextUrl,
    },
    repo: asString(raw.repo),
    tools: Boolean(raw.tools),
  }

  config.displayCode = displayDeckCode(config.code)
  config.family = config.code.split('/')[0]
  return config
}
