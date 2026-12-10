// Сборка готового HTML страниц (scripts/prerender.mjs): тот же интерфейс, что в браузере,
// только роутер статический. В браузере main.tsx «подхватывает» эту разметку (hydrateRoot).
import { StrictMode } from 'react'
import { prerenderToNodeStream } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import { AppRoutes } from './App'

async function renderOnce(url: string): Promise<string> {
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
    // большие блоки React по умолчанию выносит в конец документа и подставляет скриптом — здесь не нужно
    { progressiveChunkSize: Number.POSITIVE_INFINITY },
  )
  let html = ''
  for await (const chunk of prelude) html += chunk
  return html
}

export async function render(url: string): Promise<string> {
  // Пока код страницы (React.lazy) ещё не загружен, React пишет заглушку и прячет содержимое
  // в скрытый блок, который потом подставляет скрипт. Без скрипта страница была бы пустой.
  // Второй проход — код уже загружен, содержимое попадает в HTML сразу на своё место.
  for (let i = 0; i < 3; i++) {
    const html = await renderOnce(url)
    if (!html.includes('<!--$?-->')) return html
  }
  throw new Error(`prerender: ${url} — содержимое страницы так и не отрисовалось без заглушки`)
}
