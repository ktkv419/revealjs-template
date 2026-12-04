let mermaidPromise

async function loadMermaid() {
  if (!mermaidPromise) {
    // Mermaid is a large dependency. Importing it lazily means decks that
    // never use a diagram do not download it at all.
    mermaidPromise = import('mermaid').then((module) => module.default)
  }

  return mermaidPromise
}

export default () => ({
  id: 'mermaid',

  async init(reveal) {
    const elements = Array.from(reveal.getRevealElement().querySelectorAll('.mermaid'))
    if (elements.length === 0) return

    const config = reveal.getConfig().mermaid || {}
    const pluginConfig = reveal.getConfig().mermaidPlugin || {}

    let mermaid
    try {
      mermaid = await loadMermaid()
    } catch (error) {
      console.error('Unable to load Mermaid', error)
      elements.forEach((element) => {
        element.dataset.mermaidError = 'true'
      })
      return
    }

    mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'strict',
      theme: 'dark',
      ...config,
    })

    for (const [index, element] of elements.entries()) {
      if (element.dataset.mermaidRendered === 'true') continue

      const definition = element.textContent.trim()
      if (!definition) continue

      try {
        const proceed = await pluginConfig.beforeRender?.(element)
        if (proceed === false) continue

        const { svg } = await mermaid.render(
          `mermaid-${index}-${Date.now().toString(36)}`,
          definition,
        )

        element.innerHTML = svg
        element.dataset.mermaidRendered = 'true'

        await pluginConfig.afterRender?.(element)
      } catch (error) {
        console.error('Mermaid render failed', error)
        element.textContent = error instanceof Error ? error.message : String(error)
      }
    }
  },
})
