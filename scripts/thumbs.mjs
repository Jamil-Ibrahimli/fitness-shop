// Уменьшенные копии фото товаров (320 px) для карточек каталога.
// Браузер сам выбирает между ними и полными 600 px через srcset (см. ProductImage).
// Пересоздаёт только новые или изменённые фото; запускается перед каждой сборкой.
import { mkdir, readdir, stat } from 'node:fs/promises'
import sharp from 'sharp'

const SRC = 'public/images/products'
const OUT = `${SRC}/sm`
const SIZE = 320

await mkdir(OUT, { recursive: true })
let made = 0
for (const file of await readdir(SRC)) {
  if (!/\.(avif|webp|jpe?g|png)$/i.test(file)) continue
  const src = `${SRC}/${file}`
  const out = `${OUT}/${file.replace(/\.\w+$/, '.avif')}`
  const fresh = await stat(out).then((o) => o.mtimeMs >= 0 && stat(src).then((s) => o.mtimeMs >= s.mtimeMs), () => false)
  if (fresh) continue
  await sharp(src).resize(SIZE, SIZE, { fit: 'contain', background: '#ffffff' }).avif({ quality: 55 }).toFile(out)
  made++
}
console.log(`thumbs: ${made} new`)
