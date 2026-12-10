import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/oswald/wght.css'
import '@fontsource-variable/ibm-plex-sans/wght.css'
import './styles/tokens.css'
import './styles/global.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// В собранном сайте страница уже размечена (scripts/prerender.mjs) — React её «оживляет».
// В режиме разработки разметки нет — рисуем с нуля.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
