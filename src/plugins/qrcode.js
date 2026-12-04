import QRCode from 'qrcode'

const FALLBACK_DARK = '#080a0c'
const FALLBACK_LIGHT = '#f1f3f4'

function normalizeColor(value, fallback) {
  const color = String(value || '').trim()
  if (!color) return fallback
  if (color.startsWith('#')) return color

  const rgb = color.match(/rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/i)
  if (!rgb) return fallback

  return `#${rgb
    .slice(1, 4)
    .map((channel) => Number(channel).toString(16).padStart(2, '0'))
    .join('')}`
}

function themeColors() {
  const style = getComputedStyle(document.documentElement)

  return {
    dark: normalizeColor(style.getPropertyValue('--qr-dark'), FALLBACK_DARK),
    light: normalizeColor(style.getPropertyValue('--qr-light'), FALLBACK_LIGHT),
  }
}

function encodedValue(image) {
  return (
    image.dataset.qr ||
    image.dataset.qrValue ||
    image.getAttribute('src') ||
    image.getAttribute('href') ||
    ''
  )
}

async function renderQRCode(image, defaults) {
  if (image.dataset.qrRendered === 'true') return

  const value = encodedValue(image)
  if (!value) return

  // The Signal edition uses dark modules on a light plate. Decks that need
  // the inverse can set data-qr-invert="true".
  const invert = image.dataset.qrInvert === 'true'
  const dark = normalizeColor(image.dataset.qrDark, invert ? defaults.light : defaults.dark)
  const light = normalizeColor(image.dataset.qrLight, invert ? defaults.dark : defaults.light)

  try {
    const dataUrl = await QRCode.toDataURL(value, {
      width: Number(image.dataset.qrWidth) || 600,
      margin: 1,
      errorCorrectionLevel: 'H',
      color: { dark, light },
    })

    image.dataset.qrValue = value
    image.dataset.qrRendered = 'true'
    image.src = dataUrl
    if (!image.alt) image.alt = 'QR code'
  } catch (error) {
    console.error('QR code generation failed', error)
  }
}

export default () => ({
  id: 'qrcode',

  init(reveal) {
    const deck = reveal.getRevealElement()
    const defaults = themeColors()

    const images = Array.from(deck.querySelectorAll('img[data-type="qrcode"]'))

    images.forEach((image) => {
      const value = encodedValue(image)
      const isLink = /^https?:\/\//i.test(value)

      if (isLink) {
        image.tabIndex = 0
        image.setAttribute('role', 'link')
      }

      const open = () => {
        if (isLink) window.open(value, '_blank', 'noopener,noreferrer')
      }

      image.addEventListener('click', open)
      image.addEventListener('keydown', (event) => {
        if (!isLink) return
        if (event.key !== 'Enter' && event.key !== ' ') return
        event.preventDefault()
        open()
      })

      renderQRCode(image, defaults)
    })
  },
})
