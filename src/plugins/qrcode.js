import QRCode from 'qrcode'

const FALLBACK_DARK = '#c0caf5'
const FALLBACK_LIGHT = '#1a1b26'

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
    // The original template intentionally rendered light modules on the
    // dark slide background. Keep that look by default, but expose
    // data-qr-invert="false" for a standard dark-on-light code.
    dark: normalizeColor(style.getPropertyValue('--r-main-color'), FALLBACK_DARK),
    light: normalizeColor(style.getPropertyValue('--r-background-color'), FALLBACK_LIGHT),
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

  const invert = image.dataset.qrInvert !== 'false'
  const dark = normalizeColor(image.dataset.qrDark, invert ? defaults.dark : defaults.light)
  const light = normalizeColor(image.dataset.qrLight, invert ? defaults.light : defaults.dark)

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
      image.addEventListener('click', () => {
        const value = encodedValue(image)
        if (/^https?:\/\//i.test(value)) {
          window.open(value, '_blank', 'noopener,noreferrer')
        }
      })

      renderQRCode(image, defaults)
    })
  },
})
