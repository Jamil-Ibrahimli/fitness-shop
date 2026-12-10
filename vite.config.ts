import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  build: {
    // manifest.json: какие файлы стилей и кода нужны каждой странице (берёт scripts/prerender.mjs)
    manifest: true,
    // серверной сборке (только для разметки страниц) картинки из public/ не нужны
    copyPublicDir: !isSsrBuild,
  },
}))
