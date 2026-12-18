import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/BrightnessAI/',
  build: {
    rollupOptions: {
      // Multi-page build: each page is a real HTML file, so GitHub Pages
      // serves /BrightnessAI/aicourse/ directly (no SPA 404 workaround).
      input: {
        main: resolve(root, 'index.html'),
        aicourse: resolve(root, 'aicourse/index.html'),
      },
    },
  },
})
