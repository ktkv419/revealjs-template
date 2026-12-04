import '@fontsource-variable/fira-code'

import './styles/fonts.css'
import './styles/tailwind.css'
import 'reveal.js/reset.css'
import 'reveal.js/reveal.css'
import './styles/tokyo-night.css'
import './styles/highlight-tokyo-night.css'
import './vendor/chalkboard/style.css'
import './vendor/customcontrols/style.css'
import './styles/chalkboard-overrides.css'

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

const colors = {
  blue0: 'rgb(61, 89, 161)',
  blue: 'rgb(122, 162, 247)',
  cyan: 'rgb(125, 207, 255)',
  magenta: 'rgb(187, 154, 247)',
  orange: 'rgb(255, 158, 100)',
  yellow: 'rgb(224, 175, 104)',
  green: 'rgb(158, 206, 106)',
  teal: 'rgb(26, 188, 156)',
  red: 'rgb(255, 117, 127)',
  red1: 'rgb(219, 75, 75)',
  fg: 'rgb(192, 202, 245)',
  bg: 'rgb(26, 27, 38)',
}

const markerCursor = 'url("img/boardmarker-black.png"), auto'
const chalkCursor = 'url("img/chalk-white.png"), auto'
const SPONGE_SRC = 'img/sponge.png'

// The plugin starts on color index 0. Keep the visible foreground first and
// the background-colored swatch last so the first stroke is never invisible.
const boardmarkers = [
  colors.fg,
  colors.blue,
  colors.red,
  colors.green,
  colors.yellow,
  colors.teal,
  colors.orange,
  colors.bg,
].map((color) => ({ color, cursor: markerCursor }))

const chalks = [
  colors.fg,
  colors.blue,
  colors.red,
  colors.green,
  colors.yellow,
  colors.teal,
  colors.orange,
  colors.bg,
].map((color) => ({ color, cursor: chalkCursor }))

// Reveal 6's ESM build does not create a global by itself. Expose it for
// console access and for slides that use inline Reveal.* calls.
window.Reveal = Reveal

const highlightPlugin = RevealHighlight()

// reveal.js 6 only highlights block code by default. The original template
// also highlighted inline <code> elements, so keep that behaviour.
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

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const CHALKBOARD_ERASER_RADIUS = 16

function chalkboardScale() {
  const config = Reveal.getConfig()
  return Math.min(window.innerWidth / config.width, window.innerHeight / config.height)
}

// The plugin stores the eraser radius in canvas pixels, so a resize changes the
// size of the area erased in slide coordinates. Keep it in slide space and
// update it through the plugin's public configure() API.
function syncChalkboardEraser() {
  if (!Reveal.isReady() || !window.RevealChalkboard) return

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
  // whose sponge sits exactly on that center and whose hotspot accounts for it.
  const size = Math.max(64, Math.ceil(radius * 2 + 16))
  const center = size / 2
  const spongeWidth = Math.max(24, radius * 2)
  const spongeHeight = Math.max(16, radius * 1.25)
  const x = center - spongeWidth / 2
  const y = center - spongeHeight / 2
  const hotspot = Math.max(0, Math.round(center - radius))
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${spongeWidth.toFixed(2)}" height="${spongeHeight.toFixed(2)}" rx="4" fill="#e0af68" stroke="#1a1b26" stroke-width="2"/>
      <path d="M${(x + 8).toFixed(2)} ${(y + spongeHeight * 0.35).toFixed(2)}h${(spongeWidth - 16).toFixed(2)}M${(x + 8).toFixed(2)} ${(y + spongeHeight * 0.65).toFixed(2)}h${(spongeWidth - 24).toFixed(2)}" stroke="#1a1b26" stroke-width="1.5" stroke-linecap="round"/>
    </svg>
  `
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}") ${hotspot} ${hotspot}, auto`
}

function isEraserCursor(cursor) {
  return cursor.includes('sponge.png') || cursor.includes('e0af68')
}

function syncEraserCursors() {
  if (!Reveal.isReady()) return

  const canvases = [
    document.querySelector('#chalkboard canvas'),
    document.querySelector('#notescanvas canvas'),
  ]
  const radius = CHALKBOARD_ERASER_RADIUS * chalkboardScale()

  canvases.forEach((canvas) => {
    if (!canvas || !isEraserCursor(canvas.style.cursor)) return
    canvas.style.cursor = eraserCursor(radius)
  })
}

function watchEraserCursors() {
  const canvases = [
    document.querySelector('#chalkboard canvas'),
    document.querySelector('#notescanvas canvas'),
  ]

  canvases.forEach((canvas) => {
    if (!canvas) return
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
  document.querySelectorAll('.palette li[data-color], .palette li[data-eraser]').forEach((item) => {
    if (item.dataset.enhanced === 'true') return
    item.dataset.enhanced = 'true'
    item.setAttribute('role', 'button')
    item.setAttribute('tabindex', '0')

    if (!item.hasAttribute('aria-label')) {
      item.setAttribute(
        'aria-label',
        item.hasAttribute('data-eraser')
          ? 'Eraser'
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
      link.setAttribute('aria-label', link.title || 'Board navigation')
    }
  })
}

function enhanceCustomControls() {
  const controls = document.getElementById('customcontrols')
  if (!controls) return

  const toggle = controls.querySelector(':scope > button')
  if (toggle) {
    toggle.setAttribute('type', 'button')
    toggle.setAttribute('aria-label', toggle.title || 'Show/hide controls')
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

window.addEventListener(
  'resize',
  () => {
    syncChalkboardEraser()
    syncEraserCursors()
  },
  { passive: true },
)

Reveal.on('ready', () => {
  syncChalkboardEraser()
  watchEraserCursors()
  enhanceChalkboardPalette()
  enhanceCustomControls()
})

Reveal.initialize({
  hash: true,
  // reveal.js 6 can create slide backgrounds from a window load handler before
  // its own setup has run on narrow screens. Disabling the scroll view keeps
  // the original scaled-slide mobile behaviour and avoids that upstream race.
  scrollActivationWidth: null,
  slideNumber: true,
  transition: reducedMotion ? 'none' : 'slide',
  backgroundTransition: reducedMotion ? 'none' : 'fade',
  plugins: [
    RevealMarkdown,
    highlightPlugin,
    inlineHighlightPlugin(),
    RevealNotes,
    RevealSearch,
    RevealZoom,
    mermaidPlugin(),
    qrcodePlugin(),
    window.RevealChalkboard,
    window.RevealCustomControls,
  ],
  customcontrols: {
    collapseIcon: '<span aria-hidden="true">\uf077</span>',
    expandIcon: '<span aria-hidden="true">\uf078</span>',
    controls: [
      {
        icon: '<div>\uf00d</div>',
        title: 'Clear canvas (DEL)',
        action: 'RevealChalkboard.clear();',
      },
      {
        icon: '<div>\uf01f</div>',
        title: 'Toggle chalkboard (B)',
        action: 'RevealChalkboard.toggleChalkboard();',
      },
      {
        icon: '<div>\uf05f</div>',
        title: 'Toggle notes canvas (C)',
        action: 'RevealChalkboard.toggleNotesCanvas();',
      },
    ],
  },
  chalkboard: {
    // Notes canvas stays transparent over the slides; the chalkboard uses the
    // darker board texture. The plugin's canvas grid is disabled so only the
    // single background grid is visible and stays aligned.
    background: ['rgba(0, 0, 0, 0)', 'img/blackboard.png'],
    grid: false,
    rememberColor: [true, true],
    boardmarkerWidth: 5,
    boardmarkers,
    chalks,
    eraser: {
      src: SPONGE_SRC,
      // Slide-space radius; scaled to the drawing canvas on every resize.
      radius: 16,
    },
  },
  mermaid: {
    securityLevel: 'strict',
    theme: 'dark',
    themeVariables: {
      darkMode: true,
      textColor: colors.fg,
      background: colors.bg,
      mainBkg: colors.bg,
      lineColor: colors.fg,
      fontSize: '12px',
    },
    er: {
      minEntityWidth: 80,
      minEntityHeight: 50,
      entityPadding: 8,
    },
  },
})
