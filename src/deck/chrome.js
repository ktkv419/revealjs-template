import { currentTimestamp, currentYear, padNumber } from './config.js'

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

function explicitTitle(element) {
  return normalizeTitle(element?.dataset.title)
}

function collectGroups(root) {
  const groups = []

  for (const child of root.children) {
    if (child.tagName !== 'SECTION') continue

    const nested = Array.from(child.children).filter((element) => element.tagName === 'SECTION')

    if (nested.length > 0) {
      groups.push({
        element: child,
        slides: nested.map((element, index) => ({ element, v: index + 1 })),
      })
    } else {
      groups.push({
        element: child,
        slides: [{ element: child, v: 1 }],
      })
    }
  }

  return groups
}

function titleFor(slide, fallback = '') {
  return (
    explicitTitle(slide.element) ||
    normalizeTitle(firstHeading(slide.element)) ||
    explicitTitle(slide.element.closest('.slides > section')) ||
    fallback
  )
}

function buildModels(groups) {
  const totalH = groups.length
  const outline = groups.map((group, index) => titleFor(group.slides[0], `Тема ${index + 1}`))
  const agenda = groups
    .map((group, index) => ({ group, index }))
    .filter(({ group }) => {
      const first = group.slides[0].element
      return (
        !group.element.hasAttribute('data-omit-outline') && !first.hasAttribute('data-omit-outline')
      )
    })
    .map(({ index }) => ({ title: outline[index], index }))
  const contentThemeOrdinal = new Map(agenda.map((item, index) => [item.index, index + 1]))
  const contentThemeTotal = agenda.length

  const models = []

  groups.forEach((group, groupIndex) => {
    group.slides.forEach((slide) => {
      const title = titleFor(slide, outline[groupIndex])
      models.push({
        element: slide.element,
        groupElement: group.element,
        h: groupIndex + 1,
        v: slide.v,
        totalH,
        totalV: group.slides.length,
        title,
        themeTitle: outline[groupIndex],
        outline,
        agenda,
        groupIndex,
        contentThemeOrdinal: contentThemeOrdinal.get(groupIndex) ?? null,
        contentThemeTotal,
      })
    })
  })

  return models
}

function statusItems(model) {
  const indexes = [
    model.groupIndex - 1,
    model.groupIndex,
    model.groupIndex + 1,
    model.groupIndex + 2,
    model.groupIndex + 3,
  ]

  return indexes
    .filter((index) => index >= 0 && index < model.outline.length)
    .map((index) => model.outline[index])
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

function createRail(position, left, right, lang) {
  const rail = document.createElement('header')
  rail.className = `rail rail-${position}`
  rail.setAttribute(
    'aria-label',
    lang === 'ru'
      ? position === 'top'
        ? 'Верхняя навигация презентации'
        : 'Нижняя навигация презентации'
      : position === 'top'
        ? 'Presentation top navigation'
        : 'Presentation bottom navigation',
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

function createStatus(items, currentTitle, lang) {
  const rail = document.createElement('div')
  rail.className = 'status-rail'
  rail.setAttribute('aria-label', lang === 'ru' ? 'Структура презентации' : 'Presentation outline')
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

    if (titleKey(item) === currentKey) {
      span.classList.add('is-current')
      span.setAttribute('aria-current', 'true')

      const dot = document.createElement('span')
      dot.className = 'status-dot'
      dot.setAttribute('aria-hidden', 'true')
      span.prepend(dot)
    }

    rail.append(span)
  })

  return rail
}

function positionLabel(model) {
  const index = model.totalV > 1 ? `${padNumber(model.h)}.${model.v}` : padNumber(model.h)
  return `${index} / ${padNumber(model.totalH)}`
}

function kickerText(deck, model) {
  if (model.h === 1 && model.totalV === 1) return deck.displayCode
  if (model.h === model.totalH && model.totalV === 1) return `END / ${deck.displayCode}`

  if (model.totalV > 1 && model.contentThemeOrdinal) {
    if (model.v === 1) {
      return `THEME ${padNumber(model.contentThemeOrdinal)} / ${padNumber(model.contentThemeTotal)}`
    }

    return `${padNumber(model.contentThemeOrdinal)}.${model.v}`
  }

  if (model.totalV > 1) {
    if (model.v === 1) return `THEME ${padNumber(model.h)} / ${padNumber(model.totalH)}`
    return `${padNumber(model.h)}.${model.v}`
  }

  if (model.contentThemeOrdinal) {
    return `${padNumber(model.contentThemeOrdinal)} / ${padNumber(model.contentThemeTotal)}`
  }

  return `${padNumber(model.h)} / ${padNumber(model.totalH)}`
}

function ensureKicker(slide, text) {
  const targets = [
    slide.querySelector('.slide-head'),
    slide.querySelector('.cover-copy'),
    slide.querySelector('.theme-copy'),
    slide.querySelector('.slide-body'),
  ].filter(Boolean)

  const host = targets[0]
  if (!host) return

  let kicker = host.querySelector('.kicker')

  if (!kicker) {
    kicker = document.createElement('div')
    kicker.className = 'kicker'
    host.prepend(kicker)
  }

  kicker.textContent = text
  kicker.classList.toggle('is-cyrillic', hasCyrillic(text))
}

function fillThemeNumbers(model) {
  const number = padNumber(model.contentThemeOrdinal || model.h)
  model.element.querySelectorAll('.theme-number').forEach((element) => {
    element.textContent = number
  })
}

function fillDimensions(deck, model) {
  const label = `${deck.family} / ${currentYear()}`
  model.element.querySelectorAll('.dimension-label').forEach((element) => {
    element.textContent = label
  })
}

function fillAgenda(model) {
  model.element.querySelectorAll('[data-auto="outline"]').forEach((element) => {
    element.replaceChildren()

    model.agenda.forEach((item, index) => {
      const row = document.createElement('li')
      row.className = 'agenda-item'

      const number = document.createElement('span')
      number.className = 'agenda-index'
      number.textContent = `${padNumber(index + 1)} `

      const title = document.createElement('span')
      title.className = 'agenda-title'
      title.textContent = item.title

      row.append(number, title)
      element.append(row)
    })
  })
}

function fillQrPlaceholder(deck, element) {
  const source = element.dataset.qr
  const value =
    source === 'next'
      ? deck.next
      : source === 'repo'
        ? { label: deck.displayCode, url: deck.repo }
        : null

  if (!value?.url) {
    element.hidden = true
    return
  }

  element.hidden = false
  element.replaceChildren()

  const label = document.createElement('p')
  label.className = 'qr-label'
  label.textContent = source === 'repo' ? 'SCAN / SOURCE' : 'SCAN / NEXT'

  const box = document.createElement('div')
  box.className = 'qr-box'

  const image = document.createElement('img')
  image.dataset.type = 'qrcode'
  image.dataset.qr = value.url
  image.dataset.qrInvert = 'false'
  image.alt = value.label ? `QR-код: ${value.label}` : 'QR-код'
  box.append(image)

  const caption = document.createElement('figcaption')
  caption.className = 'qr-caption'
  const left = document.createElement('span')
  left.textContent = value.label || deck.displayCode
  const right = document.createElement('span')
  right.textContent = deck.displayCode
  caption.append(left, right)

  element.append(label, box, caption)
}

function injectChrome(deck, model) {
  const slide = model.element

  if (!slide.classList.contains('slide')) slide.classList.add('slide')
  slide.dataset.ghost = model.title

  if (!slide.querySelector('.slide-grid')) slide.prepend(createGrid())
  if (!slide.querySelector('.status-rail')) {
    slide.append(createStatus(statusItems(model), model.themeTitle, deck.lang))
  }
  if (!slide.querySelector('.rail-top')) {
    slide.append(
      createRail('top', deck.displayCode, [model.themeTitle, positionLabel(model)], deck.lang),
    )
  }
  if (!slide.querySelector('.rail-bottom')) {
    let left = model.themeTitle

    if (model.totalV > 1 && titleKey(model.title) !== titleKey(model.themeTitle)) {
      left = titleKey(model.title).startsWith(titleKey(model.themeTitle))
        ? model.title
        : `${model.themeTitle} / ${model.title}`
    }

    const rail = createRail('bottom', left, [currentTimestamp()], deck.lang)
    const clock = rail.querySelector('.rail-group:last-child > span:last-child')
    if (clock) clock.dataset.clock = ''
    slide.append(rail)
  }

  ensureKicker(slide, kickerText(deck, model))
  fillThemeNumbers(model)
  fillDimensions(deck, model)
  fillAgenda(model)

  slide.querySelectorAll('.stamp').forEach((stamp) => {
    stamp.setAttribute('aria-hidden', 'true')
  })

  slide.querySelectorAll('[data-qr]').forEach((element) => {
    fillQrPlaceholder(deck, element)
  })
}

export function applyDeckChrome(deck) {
  const slidesRoot = document.querySelector('.reveal .slides')
  if (!slidesRoot) return

  const models = buildModels(collectGroups(slidesRoot))
  const first = models[0]

  document.documentElement.lang = deck.lang
  document.documentElement.dataset.deckId = deck.id
  document.title = deck.title || `${deck.displayCode} — ${first?.outline[0] || ''}`

  if (new URLSearchParams(window.location.search).get('tools') === '1' || deck.tools) {
    document.body.classList.add('tools-enabled')
  }

  models.forEach((model) => injectChrome(deck, model))

  const tickClock = () => {
    const value = currentTimestamp()
    document.querySelectorAll('[data-clock]').forEach((element) => {
      element.textContent = value
    })
  }

  tickClock()
  window.setInterval(tickClock, 15000)
}
