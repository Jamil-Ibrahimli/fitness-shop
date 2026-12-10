/**
 * Картинки для превью ссылок (WhatsApp, Telegram, Facebook): 1200×630 JPG в public/og/.
 *   public/og/home.jpg      — главная и разделы
 *   public/og/<slug>.jpg    — товар: фото слева, справа логотип, бренд и название
 *
 * Запускать вручную после добавления товара или смены фото/названия:  npm run og
 * Картинки коммитятся в репозиторий — при сборке на Netlify шрифты не нужны.
 * Цену на картинку не ставим: она временная, а в превью и так видна в заголовке.
 */
import { mkdirSync } from 'node:fs'
import sharp from 'sharp'
import { products } from '../src/data/products.ts'
import { store } from '../src/data/store.ts'

const W = 1200
const H = 630
const OUT = 'public/og'
const ACCENT = '#e63312'
mkdirSync(OUT, { recursive: true })

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Перенос по словам: не длиннее max символов в строке. */
function wrap(text, max) {
  const lines = []
  let line = ''
  for (const word of text.split(/\s+/)) {
    if (line && (line + ' ' + word).length > max) {
      lines.push(line)
      line = word
    } else line = line ? `${line} ${word}` : word
  }
  if (line) lines.push(line)
  return lines
}

const [abc, form] = store.logoParts ?? ['ABC', 'FORM']
const logo = (x, y, size) =>
  `<text x="${x}" y="${y}" font-family="Impact, 'Arial Black', sans-serif" font-size="${size}" fill="#fff">${esc(abc)}<tspan fill="${ACCENT}">${esc(form.toLowerCase())}</tspan></text>`

/* ---------- товары ---------- */

async function productImage(p) {
  const panel = 600
  const photo = await sharp(`public${p.image}`)
    .resize(500, 520, { fit: 'contain', background: '#ffffff' })
    .flatten({ background: '#ffffff' })
    .toBuffer()

  // название: крупно; если длинное — мельче, максимум 4 строки
  const name = p.name.toUpperCase()
  let size = 64
  let lines = wrap(name, 15)
  if (lines.length > 3) {
    size = 50
    lines = wrap(name, 19).slice(0, 4)
  }
  const lineH = Math.round(size * 1.08)
  const nameTop = 222 + size
  const nameSvg = lines
    .map((l, i) => `<text x="660" y="${nameTop + i * lineH}" font-family="Impact, 'Arial Black', sans-serif" font-size="${size}" fill="#fff">${esc(l)}</text>`)
    .join('')

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <rect width="${W}" height="${H}" fill="#141414"/>
    <rect width="${panel}" height="${H}" fill="#ffffff"/>
    ${logo(660, 110, 48)}
    <rect x="660" y="140" width="64" height="5" fill="${ACCENT}"/>
    ${p.brand ? `<text x="660" y="212" font-family="Arial, sans-serif" font-weight="700" font-size="24" letter-spacing="3" fill="#9d9d98">${esc(p.brand.toUpperCase())}</text>` : ''}
    ${nameSvg}
    <text x="660" y="575" font-family="Arial, sans-serif" font-size="24" fill="#c9c9c4">${esc(store.city)} · Sifariş WhatsApp-da</text>
  </svg>`

  await sharp(Buffer.from(svg))
    .composite([{ input: photo, left: 50, top: 55 }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(`${OUT}/${p.slug}.jpg`)
}

/* ---------- главная ---------- */

async function homeImage() {
  const bg = await sharp('public/images/banner/hero-wide.webp').resize(W, H, { fit: 'cover', position: 'right' }).toBuffer()
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs><linearGradient id="g" x1="0" x2="1">
      <stop offset="0" stop-color="#0b0b0b" stop-opacity="0.92"/>
      <stop offset="0.55" stop-color="#0b0b0b" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#0b0b0b" stop-opacity="0"/>
    </linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#g)"/>
    ${logo(72, 250, 128)}
    <rect x="76" y="292" width="88" height="6" fill="${ACCENT}"/>
    <text x="72" y="372" font-family="Impact, 'Arial Black', sans-serif" font-size="54" fill="#fff">İDMAN QİDASI · ${esc(store.city.toLocaleUpperCase('az'))}</text>
    <text x="74" y="438" font-family="Arial, sans-serif" font-size="30" fill="#d6d6d2">Yalnız orijinal. Sifariş WhatsApp-da.</text>
  </svg>`
  await sharp(bg)
    .composite([{ input: Buffer.from(svg) }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(`${OUT}/home.jpg`)
}

await homeImage()
for (const p of products) if (p.image) await productImage(p)
console.log(`og: home + ${products.filter((p) => p.image).length} товаров → ${OUT}/`)
