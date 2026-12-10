import { store } from '../data/store'
import type { Product } from '../data/types'
import { formatPrice } from './format'

export function waLink(text: string): string {
  return `https://wa.me/${store.whatsapp}?text=${encodeURIComponent(text)}`
}

export function productTitle(product: Product): string {
  return [product.name, product.weight].filter(Boolean).join(' ')
}

/** Готовое сообщение для заказа (или вопроса о поступлении). */
export function orderMessage(product: Product, variant?: string): string {
  const title = productTitle(product)
  // «, dad: vanil» — toLocaleLowerCase('az'), чтобы «İ» правильно превращалась в «i»
  const variantPart =
    variant && product.variants ? `, ${product.variants.label}: ${variant.toLocaleLowerCase('az')}` : ''

  if (product.status === 'soon') {
    return `Salam! ${title}${variantPart} nə vaxt stokda olacaq? Sifariş etmək istəyirəm.`
  }
  const preorder = product.status === 'preorder' ? ' (sifarişlə)' : ''
  return `Salam! Sifariş etmək istəyirəm: ${title}${variantPart}${preorder}`
}

/** Адрес сайта: на Netlify — из переменной URL при сборке (vite.config.ts), иначе store.siteUrl. Локально пусто. */
const siteUrl = (import.meta.env.VITE_SITE_URL || store.siteUrl).replace(/\/$/, '')

/**
 * Ссылка на страницу товара в конце сообщения: WhatsApp сам подтягивает к ней карточку с фото и названием
 * (картинки из public/og, см. scripts/og-images.mjs). Приложить картинку через wa.me нельзя — только текст.
 * Без адреса сайта (локальная разработка) ссылку не добавляем.
 */
function withProductLink(text: string, product: Product): string {
  return siteUrl ? `${text}\n\n${siteUrl}/catalog/${product.slug}` : text
}

export function orderLink(product: Product, variant?: string): string {
  return waLink(withProductLink(orderMessage(product, variant), product))
}

const variantPlural: Record<string, string> = { dad: 'dadlar', rəng: 'rənglər', ölçü: 'ölçülər' }

/**
 * Заказ прямо из карточки (главная) — без выбора вкуса.
 * Если вариантов несколько, в сообщении сразу вопрос «Hansı dadlar var?», уточняют в чате.
 */
export function quickOrderLink(product: Product): string {
  const values = product.variants?.values ?? []
  if (values.length === 1) return orderLink(product, values[0])

  const base = orderMessage(product)
  if (values.length > 1 && product.status !== 'soon') {
    const label = product.variants?.label ?? ''
    return waLink(withProductLink(`${base}. Hansı ${variantPlural[label] ?? 'variantlar'} var?`, product))
  }
  return waLink(withProductLink(base, product))
}

export const generalMessage = 'Salam! İdman qidası seçmək istəyirəm.'

/** Одно сообщение на всю корзину: список с количеством и сумма. */
export function cartMessage(lines: { product: Product; variant?: string; qty: number }[]): string {
  const rows = lines.map((l, i) => {
    const variantPart =
      l.variant && l.product.variants ? `, ${l.product.variants.label}: ${l.variant.toLocaleLowerCase('az')}` : ''
    const preorder = l.product.status === 'preorder' ? ' (sifarişlə)' : ''
    return `${i + 1}. ${productTitle(l.product)}${variantPart}${preorder} — ${l.qty} əd.`
  })
  const total = lines.reduce((sum, l) => sum + l.qty * l.product.price, 0)
  return ['Salam! Sifariş etmək istəyirəm:', ...rows, `Cəmi: ${formatPrice(total)}`].join('\n')
}

export function cartLink(lines: Parameters<typeof cartMessage>[0]): string {
  return waLink(cartMessage(lines))
}
