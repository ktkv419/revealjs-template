import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Relative base keeps the build portable across GitHub Pages, Netlify,
  // Vercel and plain static hosting without hard-coding a repository name.
  base: './',
  plugins: [tailwindcss()],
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
  },
})
