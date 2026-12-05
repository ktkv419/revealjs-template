import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const root = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  // Relative base keeps the build portable across GitHub Pages, Netlify,
  // Vercel and plain static hosting without hard-coding a repository name.
  base: './',
  server: {
    host: true,
    port: 8000,
  },
  preview: {
    host: true,
    port: 8001,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    // Mermaid's diagram engines are large but lazy-loaded in separate chunks.
    chunkSizeWarningLimit: 1600,
    rollupOptions: {
      input: {
        index: resolve(root, 'index.html'),
        // Add every deck file here so `vite build` emits it:
        // myTalk: resolve(root, 'my-talk.html'),
      },
    },
  },
})
