import './styles/fonts.css'
import 'reveal.js/reset.css'
import 'reveal.js/reveal.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/layout.css'
import './styles/components.css'
import './styles/slides.css'
import './styles/transitions.css'
import './styles/highlight.css'
import './vendor/chalkboard/style.css'
import './vendor/customcontrols/style.css'
import './styles/tools.css'
import './styles/print.css'

import Reveal from 'reveal.js'
import RevealHighlight from 'reveal.js/plugin/highlight'
import RevealMarkdown from 'reveal.js/plugin/markdown'
import RevealNotes from 'reveal.js/plugin/notes'
import RevealSearch from 'reveal.js/plugin/search'
import RevealZoom from 'reveal.js/plugin/zoom'

// These two plugins are vendored because they are not published as ESM
// packages. They expose window.RevealChalkboard / window.RevealCustomControls.
import './vendor/chalkboard/plugin.js'
import './vendor/customcontrols/plugin.js'

import mermaidPlugin from './plugins/mermaid.js'
import qrcodePlugin from './plugins/qrcode.js'
import { readDeckConfig } from './deck/config.js'
import { applyDeckChrome } from './deck/chrome.js'

const deck = readDeckConfig()
applyDeckChrome(deck)

const toolsEnabled = document.body.classList.contains('tools-enabled')
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Reveal 6's ESM build does not create a global by itself. Expose it for
// console access and for slides that use inline Reveal.* calls.
window.Reveal = Reveal

const highlightPlugin = RevealHighlight()

// reveal.js 6 only highlights block code by default. The template also
// highlights inline <code> elements.
const inlineHighlightPlugin = () => ({
  id: 'inline-highlight',
  init(reveal) {
    const hljs = highlightPlugin.hljs
    if (!hljs) return

    reveal
      .getRevealElement()
      .querySelectorAll('code')
      .forEach((block) => {
        if (block.closest('pre') || block.classList.contains('hljs')) return
        hljs.highlightElement(block)
      })
  },
})

const TOOL_COLORS = {
  primary: '#f1f3f4',
  accent: '#ff633d',
  value: '#9aa5ce',
  ok: '#b6e65a',
  warn: '#ffb020',
  danger: '#f04452',
  canvas: '#080a0c',
}

const markerCursor = 'url("img/tools/marker.svg") 4 28, auto'
const chalkCursor = 'url("img/tools/chalk.svg") 4 28, auto'
const SPONGE_SRC = 'img/tools/eraser.svg'

const boardmarkers = [
  TOOL_COLORS.primary,
  TOOL_COLORS.accent,
  TOOL_COLORS.value,
  TOOL_COLORS.ok,
  TOOL_COLORS.warn,
  TOOL_COLORS.danger,
  TOOL_COLORS.canvas,
].map((color) => ({ color, cursor: markerCursor }))

const chalks = [
  TOOL_COLORS.primary,
  TOOL_COLORS.accent,
  TOOL_COLORS.value,
  TOOL_COLORS.ok,
  TOOL_COLORS.warn,
  TOOL_COLORS.danger,
  TOOL_COLORS.canvas,
].map((color) => ({ color, cursor: chalkCursor }))

const CHALKBOARD_ERASER_RADIUS = 16

function chalkboardScale() {
  const config = Reveal.getConfig()
  return Math.min(window.innerWidth / config.width, window.innerHeight / config.height)
}

// The plugin stores the eraser radius in canvas pixels, so a resize changes the
// size of the area erased in slide coordinates. Keep it in slide space and
// update it through the plugin's public configure() API.
function syncChalkboardEraser() {
  if (!toolsEnabled || !Reveal.isReady() || !window.RevealChalkboard) return

  window.RevealChalkboard.configure({
    eraser: {
      src: SPONGE_SRC,
      radius: CHALKBOARD_ERASER_RADIUS * chalkboardScale(),
    },
    grid: false,
  })
}

function eraserCursor(radius) {
  // The plugin clears a circle centered at pointer + radius. Build a cursor
  // whose ring sits exactly on that center and whose hotspot accounts for it.
  const size = Math.max(64, Math.ceil(radius * 2 + 16))
  const center = size / 2
  const hotspot = Math.max(0, Math.round(center - radius))
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <circle cx="${center}" cy="${center}" r="${radius}" fill="rgba(255,99,61,.08)" stroke="#ff633d" stroke-width="1.5"/>
      <rect x="${center - 5}" y="${center - 5}" width="10" height="10" fill="#ff633d"/>
    </svg>
  `
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}") ${hotspot} ${hotspot}, auto`
}

function isEraserCursor(cursor) {
  return cursor.includes('sponge.png') || cursor.includes('ff633d')
}

function canvasLayers() {
  return [
    document.querySelector('#chalkboard canvas'),
    document.querySelector('#notescanvas canvas'),
  ].filter(Boolean)
}

function syncEraserCursors() {
  if (!toolsEnabled || !Reveal.isReady()) return

  const radius = CHALKBOARD_ERASER_RADIUS * chalkboardScale()
  canvasLayers().forEach((canvas) => {
    if (!isEraserCursor(canvas.style.cursor)) return
    canvas.style.cursor = eraserCursor(radius)
  })
}

function watchEraserCursors() {
  if (!toolsEnabled) return

  canvasLayers().forEach((canvas) => {
    const sync = () => {
      if (!isEraserCursor(canvas.style.cursor)) return
      canvas.style.cursor = eraserCursor(CHALKBOARD_ERASER_RADIUS * chalkboardScale())
    }

    sync()
    new MutationObserver(sync).observe(canvas, {
      attributes: true,
      attributeFilter: ['style'],
    })
  })
}

function enhanceChalkboardPalette() {
  if (!toolsEnabled) return

  const russian = deck.lang === 'ru'

  document.querySelectorAll('.palette li[data-color], .palette li[data-eraser]').forEach((item) => {
    if (item.dataset.enhanced === 'true') return
    item.dataset.enhanced = 'true'
    item.setAttribute('role', 'button')
    item.setAttribute('tabindex', '0')

    if (!item.hasAttribute('aria-label')) {
      item.setAttribute(
        'aria-label',
        item.hasAttribute('data-eraser')
          ? russian
            ? 'Ластик'
            : 'Eraser'
          : russian
            ? `Цвет ${Number(item.dataset.color) + 1}`
            : `Select color ${Number(item.dataset.color) + 1}`,
      )
    }

    const glyph = item.querySelector('div')
    if (glyph) glyph.setAttribute('aria-hidden', 'true')
    const image = item.querySelector('img')
    if (image) image.alt = ''

    item.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        item.click()
      }
    })
  })

  document.querySelectorAll('.boardhandle a').forEach((link) => {
    if (!link.hasAttribute('aria-label')) {
      link.setAttribute(
        'aria-label',
        link.title || (russian ? 'Навигация по доскам' : 'Board navigation'),
      )
    }
  })
}

function enhanceCustomControls() {
  const controls = document.getElementById('customcontrols')
  if (!controls) return

  const toggle = controls.querySelector(':scope > button')
  if (toggle) {
    toggle.setAttribute('type', 'button')
    toggle.setAttribute('aria-label', toggle.title || 'Показать или скрыть инструменты')
    toggle.setAttribute('aria-expanded', String(!controls.classList.contains('collapsed')))

    const syncExpanded = () => {
      toggle.setAttribute('aria-expanded', String(!controls.classList.contains('collapsed')))
    }

    toggle.addEventListener('click', syncExpanded)
    window.addEventListener('resize', syncExpanded, { passive: true })
  }

  controls.querySelectorAll('ul li button').forEach((button) => {
    if (button.title) button.setAttribute('aria-label', button.title)
    button.setAttribute('type', 'button')

    const action = button.getAttribute('onclick')
    if (action) {
      button.removeAttribute('onclick')
      button.addEventListener('click', (event) => {
        event.preventDefault()
        Function(action)()
      })
    }
  })
}

const icon = (paths) => `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">
    ${paths}
  </svg>
`

const controls = [
  {
    icon: icon('<path d="M5 5l14 14M19 5L5 19"/>'),
    title: 'Очистить доску (DEL)',
    action: 'RevealChalkboard.clear();',
  },
  {
    icon: icon('<rect x="3" y="5" width="18" height="14"/><path d="M7 15l4-6 4 6M8 9h8"/>'),
    title: 'Доска (B)',
    action: 'RevealChalkboard.toggleChalkboard();',
  },
  {
    icon: icon('<path d="M5 3h9l5 5v13H5z"/><path d="M14 3v5h5M8 13h8M8 17h6"/>'),
    title: 'Заметки (C)',
    action: 'RevealChalkboard.toggleNotesCanvas();',
  },
]

const plugins = [
  RevealMarkdown,
  highlightPlugin,
  inlineHighlightPlugin(),
  RevealNotes,
  RevealSearch,
  RevealZoom,
  mermaidPlugin(),
  qrcodePlugin(),
]

if (toolsEnabled) {
  plugins.push(window.RevealChalkboard, window.RevealCustomControls)
}

window.addEventListener(
  'resize',
  () => {
    syncChalkboardEraser()
    syncEraserCursors()
  },
  { passive: true },
)

Reveal.on('ready', () => {
  document.body.classList.add('reveal-ready')

  if (!toolsEnabled) return

  syncChalkboardEraser()
  watchEraserCursors()
  enhanceChalkboardPalette()
  enhanceCustomControls()
})

Reveal.initialize({
  width: 1600,
  height: 900,
  margin: 0,
  center: false,
  hash: true,

  // The rails and status rail are the navigation chrome.
  controls: false,
  progress: false,
  slideNumber: false,

  transition: reducedMotion ? 'none' : 'fade',
  transitionSpeed: 'fast',
  backgroundTransition: 'none',

  // reveal.js 6 can create slide backgrounds from a window load handler before
  // its own setup has run on narrow screens. Disabling the scroll view keeps
  // the scaled-slide mobile behaviour and avoids that upstream race.
  scrollActivationWidth: null,

  plugins,

  ...(toolsEnabled
    ? {
        customcontrols: {
          collapseIcon: icon('<path d="M6 9l6 6 6-6"/>'),
          expandIcon: icon('<path d="M6 15l6-6 6 6"/>'),
          controls,
        },
        chalkboard: {
          // Notes stay transparent over the slide. The board is a solid
          // near-black surface with a single accent rule; no grid texture.
          background: ['rgba(0, 0, 0, 0)', 'img/tools/board.svg'],
          grid: false,
          rememberColor: [true, true],
          boardmarkerWidth: 4,
          chalkWidth: 6,
          boardmarkers,
          chalks,
          eraser: {
            src: SPONGE_SRC,
            // Slide-space radius; scaled to the drawing canvas on resize.
            radius: CHALKBOARD_ERASER_RADIUS,
          },
        },
      }
    : {}),

  mermaid: {
    securityLevel: 'strict',
    theme: 'base',
    themeVariables: {
      darkMode: true,
      background: TOOL_COLORS.canvas,
      primaryColor: '#151b21',
      primaryTextColor: TOOL_COLORS.primary,
      primaryBorderColor: '#242d35',
      secondaryColor: '#151b21',
      tertiaryColor: '#0d1115',
      lineColor: '#737f89',
      fontFamily: 'IBM Plex Mono, monospace',
      fontSize: '18px',
    },
  },
})
