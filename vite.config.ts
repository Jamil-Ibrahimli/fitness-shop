import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  // адрес сайта для ссылок на товар в сообщениях WhatsApp; Netlify при сборке ставит переменную URL сам
  define: { 'import.meta.env.VITE_SITE_URL': JSON.stringify(process.env.URL ?? '') },
  build: {
    // manifest.json: какие файлы стилей и кода нужны каждой странице (берёт scripts/prerender.mjs)
    manifest: true,
    // серверной сборке (только для разметки страниц) картинки из public/ не нужны
    copyPublicDir: !isSsrBuild,
  },
}))
