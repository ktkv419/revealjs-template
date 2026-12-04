import { padNumber } from './config.js'

const GRID_COLUMNS = 12

function normalizeTitle(value) {
  return String(value || '')
    .replace(/\s+/g, ' ')
    .trim()
}

function titleKey(value) {
  return normalizeTitle(value).toLocaleUpperCase('ru-RU')
}

function hasCyrillic(value) {
  return /[А-Яа-яЁё]/.test(String(value || ''))
}

function firstHeading(element) {
  return element?.querySelector('h1')?.textContent ?? ''
}

function collectSlides(root) {
  const slides = []

  for (const child of root.children) {
    if (child.tagName !== 'SECTION') continue

    const nested = Array.from(child.children).filter((element) => element.tagName === 'SECTION')

    if (nested.length > 0) {
      for (const slide of nested) {
        slides.push({ element: slide, group: child })
      }
    } else {
      slides.push({ element: child, group: child })
    }
  }

  return slides
}

function slideTitle(slide, group, index) {
  const explicit = normalizeTitle(slide.dataset.title)
  if (explicit) return explicit

  const heading = normalizeTitle(firstHeading(slide))
  if (heading) return heading

  const groupTitle = normalizeTitle(group?.dataset.title) || normalizeTitle(firstHeading(group))
  if (groupTitle) return groupTitle

  return `Слайд ${index + 1}`
}

function buildOutline(slides) {
  const outline = []
  const groupToIndex = new Map()

  for (const slide of slides) {
    if (groupToIndex.has(slide.group)) continue

    const index = outline.length
    groupToIndex.set(slide.group, index)
    outline.push(slide.title)
  }

  return { outline, groupToIndex }
}

function statusWindow(outline, currentIndex, size = 7) {
  if (outline.length <= size) return outline.slice()

  const start = Math.max(0, Math.min(currentIndex - 2, outline.length - size))
  return outline.slice(start, start + size)
}

function splitTags(value) {
  return String(value || '')
    .split(/,|\s*\/\s*/)
    .map((tag) => tag.trim())
    .filter(Boolean)
}

function unique(items) {
  const seen = new Set()
  return items.filter((item) => {
    const key = titleKey(item)
    if (!key || seen.has(key)) return false
    seen.add(key)
    return true
  })
}

function statusItems(deck, model) {
  const outline = model.outline.slice()
  const currentIndex = model.outlineIndex
  const windowItems = statusWindow(outline, currentIndex)
  const currentKey = titleKey(model.title)
  const tags = splitTags(model.element.dataset.tags)
  const context = windowItems
    .filter((item) => titleKey(item) !== currentKey && !model.sectionKeys.has(titleKey(item)))
    .slice(0, 4)

  return unique([deck.displayCode, model.title, ...tags, ...context]).slice(0, 6)
}

function createGrid() {
  const grid = document.createElement('div')
  grid.className = 'slide-grid'
  grid.setAttribute('aria-hidden', 'true')

  for (let index = 0; index < GRID_COLUMNS; index += 1) {
    grid.append(document.createElement('span'))
  }

  return grid
}

function createRail(position, left, right) {
  const rail = document.createElement('header')
  rail.className = `rail rail-${position}`
  rail.setAttribute(
    'aria-label',
    position === 'top' ? 'Верхняя навигация презентации' : 'Нижняя навигация презентации',
  )

  const leftGroup = document.createElement('div')
  leftGroup.className = 'rail-group'
  const leftStrong = document.createElement('span')
  leftStrong.className = 'rail-strong'
  leftStrong.textContent = left
  leftGroup.append(leftStrong)

  const rightGroup = document.createElement('div')
  rightGroup.className = 'rail-group'

  for (const value of right) {
    const span = document.createElement('span')
    span.textContent = value
    rightGroup.append(span)
  }

  rail.append(leftGroup, rightGroup)
  return rail
}

function createStatus(items, currentTitle) {
  const rail = document.createElement('div')
  rail.className = 'status-rail'
  rail.setAttribute('aria-label', 'Структура презентации')

  const currentKey = titleKey(currentTitle)

  items.forEach((item, index) => {
    if (index > 0) {
      const separator = document.createElement('span')
      separator.className = 'status-sep'
      separator.setAttribute('aria-hidden', 'true')
      separator.textContent = '/'
      rail.append(separator)
    }

    const span = document.createElement('span')
    span.className = 'status-item'
    span.textContent = item

    if (index === 0) {
      const dot = document.createElement('span')
      dot.className = 'status-dot'
      dot.setAttribute('aria-hidden', 'true')
      span.prepend(dot)
    }

    if (titleKey(item) === currentKey) {
      span.classList.add('is-current')
      span.setAttribute('aria-current', 'true')
    }

    rail.append(span)
  })

  return rail
}

function kickerText(deck, model) {
  if (model.element.dataset.kicker) return model.element.dataset.kicker

  if (model.type === 'cover') return deck.displayCode
  if (model.type === 'closing') return `END / ${deck.displayCode}`
  if (model.type === 'section') return `SECTION ${padNumber(model.sectionOrdinal)} / ${model.title}`

  return `${padNumber(model.contentOrdinal)} / ${model.title}`
}

function ensureKicker(slide, text) {
  if (slide.dataset.kicker === 'none') return

  const targets = [
    slide.querySelector('.slide-head'),
    slide.querySelector('.cover-copy'),
    slide.querySelector('.closing-copy'),
    slide.querySelector('.section-copy'),
    slide.querySelector('.slide-body'),
  ].filter(Boolean)

  const host = targets[0]
  if (!host) return

  let kicker = host.querySelector('.kicker')

  if (!kicker) {
    kicker = document.createElement('p')
    kicker.className = 'kicker'
    host.prepend(kicker)
  }

  kicker.textContent = text
  kicker.classList.toggle('is-cyrillic', hasCyrillic(text))
}

function fillStamp(slide, text) {
  const stamps = slide.querySelectorAll('.stamp')
  stamps.forEach((stamp) => {
    stamp.textContent = text
    stamp.classList.toggle('is-cyrillic', hasCyrillic(text))
    stamp.setAttribute('aria-hidden', 'true')
  })
}

function fillPrompt(slide) {
  const command = slide.dataset.command
  if (!command) return

  slide.querySelectorAll('[data-auto="command"]').forEach((element) => {
    element.textContent = command
  })
}

function fillAutoNumbers(slide, model) {
  const values = {
    'section-number': padNumber(model.sectionOrdinal),
    'content-number': padNumber(model.contentOrdinal),
    'slide-number': model.number,
  }

  Object.entries(values).forEach(([name, value]) => {
    slide.querySelectorAll(`[data-auto="${name}"]`).forEach((element) => {
      element.textContent = value
    })
  })
}

function fillDeckFields(deck, model) {
  const values = {
    code: deck.displayCode,
    title: deck.title || model.firstTitle,
    date: deck.date,
    year: deck.year,
    dimension: `${deck.code.split('/')[0]} / ${deck.year}`,
    revision: `REV ${deck.revision}`,
    'next-label': deck.next.label,
    repo: deck.repo,
    'slide-number': model.number,
    total: padNumber(model.total),
  }

  document.querySelectorAll('[data-deck-field]').forEach((element) => {
    const value = values[element.dataset.deckField]
    if (value !== undefined && value !== '') element.textContent = value
  })
}

function fillQrCodes(deck) {
  document.querySelectorAll('[data-qr-source]').forEach((element) => {
    const source = element.dataset.qrSource
    const image = element.matches('img') ? element : element.querySelector('img')

    if (!image) return

    if (source === 'next') {
      if (!deck.next.url) {
        element.hidden = true
        return
      }

      image.dataset.qr = deck.next.url
      image.alt = deck.next.label
        ? `QR-код: ${deck.next.label}`
        : 'QR-код со ссылкой на следующую презентацию'
      image.dataset.qrInvert = 'false'
      return
    }

    if (source === 'repo') {
      if (!deck.repo) {
        element.hidden = true
        return
      }

      image.dataset.qr = deck.repo
      image.alt = `QR-код: ${deck.displayCode}`
      image.dataset.qrInvert = 'false'
      return
    }

    if (source === 'url' && element.dataset.qrUrl) {
      image.dataset.qr = element.dataset.qrUrl
      image.dataset.qrInvert = 'false'
    }
  })
}

function injectChrome(deck, model) {
  const { element: slide } = model

  if (slide.dataset.chrome === 'none') return

  if (!slide.classList.contains('slide')) slide.classList.add('slide')

  if (!slide.querySelector('.slide-grid')) {
    slide.prepend(createGrid())
  }

  if (!slide.querySelector('.status-rail')) {
    const status = createStatus(statusItems(deck, model), model.title)
    slide.append(status)
  }

  if (!slide.querySelector('.rail-top')) {
    slide.append(createRail('top', deck.displayCode, [model.sectionTitle, model.number]))
  }

  if (!slide.querySelector('.rail-bottom')) {
    const tag = splitTags(model.element.dataset.tags)[0]
    const suffix = tag || model.nextContentTitle
    const candidate = suffix ? `${model.title} / ${suffix}` : model.title
    const left = candidate.length <= 36 ? candidate : model.title

    slide.append(createRail('bottom', left, [deck.date, `REV ${deck.revision}`]))
  }
}

export function applyDeckChrome(deck) {
  const slidesRoot = document.querySelector('.reveal .slides')
  if (!slidesRoot) return

  const slides = collectSlides(slidesRoot)

  document.documentElement.lang = deck.lang
  document.documentElement.dataset.deckId = deck.id
  document.title = deck.title ? `${deck.title} — ${deck.displayCode}` : deck.displayCode

  if (new URLSearchParams(window.location.search).get('tools') === '1' || deck.tools) {
    document.body.classList.add('tools-enabled')
  }

  let contentOrdinal = 0
  let sectionOrdinal = 0

  const models = slides.map(({ element, group }, index) => {
    const title = slideTitle(element, group, index)
    const groupTitle = slideTitle(group, group, index)
    const type = element.dataset.type || (index === 0 ? 'cover' : 'content')

    if (type === 'section') sectionOrdinal += 1
    if (!['cover', 'section', 'closing'].includes(type)) contentOrdinal += 1

    return {
      element,
      group,
      index,
      total: slides.length,
      number: `${padNumber(index + 1)} / ${padNumber(slides.length)}`,
      title,
      groupTitle,
      type,
      contentOrdinal,
      sectionOrdinal,
      sectionTitle: groupTitle,
      firstTitle: normalizeTitle(firstHeading(slides[0]?.element)) || title,
    }
  })

  const { outline, groupToIndex } = buildOutline(models)
  const sectionKeys = new Set(
    models.filter((model) => model.type === 'section').map((model) => titleKey(model.title)),
  )

  for (const model of models) {
    model.outline = outline
    model.outlineIndex = groupToIndex.get(model.group) ?? 0
    model.sectionKeys = sectionKeys
  }

  for (const [index, model] of models.entries()) {
    model.nextContentTitle =
      models.slice(index + 1).find((next) => !['section', 'closing'].includes(next.type))?.title ||
      ''
  }

  for (const model of models) {
    injectChrome(deck, model)
    ensureKicker(model.element, kickerText(deck, model))
    fillPrompt(model.element)
    fillAutoNumbers(model.element, model)

    if (model.element.querySelector('.stamp')) {
      const tag = splitTags(model.element.dataset.tags)[0]
      const candidate = `${model.title} / ${model.nextContentTitle || padNumber(model.index + 1)}`
      const fallback = `${padNumber(model.contentOrdinal || model.sectionOrdinal || model.index + 1)} / ${tag || deck.code}`
      const stamp =
        model.element.dataset.stamp ||
        (model.type === 'closing'
          ? `END / ${deck.displayCode}`
          : candidate.length <= 24
            ? candidate
            : fallback)

      fillStamp(model.element, stamp)
    }
  }

  if (models[0]) fillDeckFields(deck, models[0])
  fillQrCodes(deck)
}
