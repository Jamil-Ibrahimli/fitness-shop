/**
 * После `vite build`: отдельный HTML на каждую страницу — с её заголовком, описанием, превью и разметкой для Google.
 *
 * Зачем: WhatsApp, Telegram и Facebook не запускают JavaScript, они читают только HTML.
 * Без этого любая ссылка на сайт показывала бы одно и то же превью главной.
 * Плюс готовая разметка самой страницы (src/entry-server.tsx): текст и фото видны сразу, ещё до загрузки скрипта,
 * а React потом её «оживляет» (hydrateRoot в main.tsx). Сайт по-прежнему работает как одно приложение.
 *
 * Пишет в dist/:
 *   index.html, catalog/index.html, catalog/<slug>/index.html, guides/…, calculator/, faq/
 *   sitemap.xml, robots.txt
 *
 * Адрес сайта: переменная URL (Netlify ставит её сам при сборке), иначе store.siteUrl.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { pathToFileURL } from 'node:url'
import { faq } from '../src/data/faq.ts'
import { guides } from '../src/data/guides.ts'
import { products } from '../src/data/products.ts'
import { pageMeta, pageTitle } from '../src/data/seo.ts'
import { store } from '../src/data/store.ts'
import { fullName, productMeta } from '../src/lib/product.ts'

const DIST = 'dist'
const SSR = 'dist-ssr' // vite build --ssr src/entry-server.tsx
const SITE = (process.env.URL || store.siteUrl || '').replace(/\/$/, '')
if (!SITE) console.warn('prerender: адрес сайта неизвестен (нет URL и store.siteUrl) — ссылки в превью будут относительными, карта сайта не создана')

const abs = (path) => `${SITE}${path}`
const attr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const text = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
// JSON внутри <script>: «</» не должно закрыть тег раньше времени
const ld = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`

const template = readFileSync(`${DIST}/index.html`, 'utf8')

/** Подставляет в шаблон заголовок, описание, превью, canonical и разметку. */
function render({ path, title, description, image, type = 'website', jsonLd = [], preload = [] }) {
  const url = abs(path)
  const head = [
    // canonical — только с настоящим адресом: относительный Google считает ошибкой
    ...(SITE ? [`<link rel="canonical" href="${attr(url)}" />`] : []),
    ...preload,
    `<meta property="og:site_name" content="${attr(store.name)}" />`,
    `<meta property="og:locale" content="az_AZ" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:title" content="${attr(title)}" />`,
    `<meta property="og:description" content="${attr(description)}" />`,
    `<meta property="og:url" content="${attr(url)}" />`,
    `<meta property="og:image" content="${attr(abs(image))}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...jsonLd.map(ld),
  ].join('\n    ')

  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${text(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${attr(description)}" />`)
    .replace(/\s*<\/head>/, `\n    ${head}\n  </head>`)
}

function write(path, html) {
  const file = path === '/' ? `${DIST}/index.html` : `${DIST}${path}/index.html`
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
}

/* ---------- готовая разметка страницы ---------- */

// Страницы, кроме главной, грузятся отдельными файлами (React.lazy в App.tsx). Их стили и код
// подключаем прямо в HTML страницы — иначе готовая разметка мелькнёт без стилей, пока они догружаются.
const manifest = JSON.parse(readFileSync(`${DIST}/.vite/manifest.json`, 'utf8'))
const pageFile = (path) => {
  if (path === '/') return null
  if (path === '/catalog') return 'src/pages/Catalog/Catalog.tsx'
  if (path.startsWith('/catalog/')) return 'src/pages/Product/Product.tsx'
  if (path === '/guides') return 'src/pages/Guides/Guides.tsx'
  if (path.startsWith('/guides/')) return 'src/pages/Guide/Guide.tsx'
  if (path === '/calculator') return 'src/pages/Calculator/Calculator.tsx'
  if (path === '/faq') return 'src/pages/Faq/Faq.tsx'
  throw new Error(`prerender: не знаю файл страницы для ${path}`)
}
function pageAssets(path) {
  const key = pageFile(path)
  if (!key) return []
  const css = new Set()
  const js = new Set()
  const walk = (k) => {
    const chunk = manifest[k]
    if (!chunk || chunk.isEntry) return // общий код и стили и так подключены в index.html
    js.add(chunk.file)
    chunk.css?.forEach((f) => css.add(f))
    chunk.imports?.forEach(walk)
  }
  walk(key)
  return [
    ...[...css].map((f) => `<link rel="stylesheet" crossorigin href="/${f}" />`),
    ...[...js].map((f) => `<link rel="modulepreload" crossorigin href="/${f}" />`),
  ]
}

const { render: renderApp } = await import(pathToFileURL(`${SSR}/entry-server.js`).href)

const pages = []
const add = (page) => pages.push(page)

const availability = {
  'in-stock': 'https://schema.org/InStock',
  preorder: 'https://schema.org/PreOrder',
  soon: 'https://schema.org/OutOfStock',
}

/* ---------- главная и разделы ---------- */

add({
  path: '/',
  title: pageTitle(null),
  description: store.description,
  image: '/og/home.jpg',
  // баннер — самый крупный элемент первого экрана: браузер начинает качать его сразу, не дожидаясь скриптов
  preload: [
    '<link rel="preload" as="image" href="/images/banner/hero-mobile.webp" media="(max-width: 699px)" fetchpriority="high" />',
    '<link rel="preload" as="image" href="/images/banner/hero-wide.webp" media="(min-width: 700px)" fetchpriority="high" />',
  ],
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'Store',
      name: store.name,
      description: store.description,
      url: abs('/'),
      image: abs('/og/home.jpg'),
      telephone: store.phoneDisplay.replace(/\s/g, ''),
      address: { '@type': 'PostalAddress', addressLocality: store.city, addressCountry: 'AZ' },
      currenciesAccepted: 'AZN',
    },
  ],
})

for (const key of ['catalog', 'guides', 'calculator']) {
  add({ path: `/${key}`, title: pageTitle(pageMeta[key].title), description: pageMeta[key].description, image: '/og/home.jpg' })
}

add({
  path: '/faq',
  title: pageTitle(pageMeta.faq.title),
  description: pageMeta.faq.description,
  image: '/og/home.jpg',
  jsonLd: [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a.join(' ') },
      })),
    },
  ],
})

/* ---------- товары ---------- */

for (const p of products) {
  const meta = productMeta(p)
  const path = `/catalog/${p.slug}`
  const image = p.image ? `/og/${p.slug}.jpg` : '/og/home.jpg'
  add({
    path,
    title: pageTitle(meta.title),
    description: meta.description,
    image,
    type: 'product',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: fullName(p),
        sku: p.slug,
        ...(p.brand && { brand: { '@type': 'Brand', name: p.brand } }),
        ...(p.short && { description: p.short }),
        image: [abs(image), ...(p.image ? [abs(p.image)] : [])],
        // Оценки и отзывы сюда НЕ ставим: числа на сайте пока выдуманные, а Google за ненастоящие отзывы наказывает.
        offers: {
          '@type': 'Offer',
          url: abs(path),
          price: p.price.toFixed(2),
          priceCurrency: 'AZN',
          availability: availability[p.status],
          itemCondition: 'https://schema.org/NewCondition',
        },
      },
    ],
  })
}

/* ---------- статьи ---------- */

for (const g of guides) {
  add({
    path: `/guides/${g.slug}`,
    title: pageTitle(g.title),
    description: g.lead,
    image: '/og/home.jpg',
    type: 'article',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: g.title,
        description: g.lead,
        image: abs('/og/home.jpg'),
        inLanguage: 'az',
        publisher: { '@type': 'Organization', name: store.name },
      },
    ],
  })
}

/* ---------- запись страниц ---------- */

// Пустая оболочка — для адресов без своей страницы (корзина, 404). Там React рисует всё сам.
writeFileSync(`${DIST}/app.html`, template)

for (const page of pages) {
  const markup = await renderApp(page.path)
  const html = render({ ...page, preload: [...(page.preload ?? []), ...pageAssets(page.path)] })
  write(page.path, html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`))
}

/* ---------- _redirects для Netlify ---------- */

// Явное правило на каждую страницу — раньше общего «всё → index.html» (оно в public/_redirects).
// Так Netlify отдаёт файл страницы и для /catalog/x, и для /catalog/x/, независимо от настроек «красивых адресов».
const rules = pages.filter((p) => p.path !== '/').map((p) => `${p.path}  ${p.path}/index.html  200`)
// общее правило из public/_redirects ведёт на пустую оболочку: разметка главной для чужого адреса не подойдёт
const spaFallback = readFileSync(`${DIST}/_redirects`, 'utf8').trim().replace('/index.html', '/app.html')
writeFileSync(`${DIST}/_redirects`, [...rules, spaFallback].join('\n') + '\n')

/* ---------- карта сайта и robots.txt ---------- */

if (SITE) {
  const urls = pages.map((p) => `  <url><loc>${text(abs(p.path))}</loc></url>`).join('\n')
  writeFileSync(`${DIST}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
}
writeFileSync(
  `${DIST}/robots.txt`,
  ['User-agent: *', 'Allow: /', 'Disallow: /sebet', ...(SITE ? ['', `Sitemap: ${abs('/sitemap.xml')}`] : [])].join('\n') + '\n',
)

console.log(`prerender: ${pages.length} страниц${SITE ? ` · ${SITE} · sitemap.xml` : ''} · robots.txt`)
