import { store } from '../data/store'
import type { Product } from '../data/types'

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

export function orderLink(product: Product, variant?: string): string {
  return waLink(orderMessage(product, variant))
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
    return waLink(`${base}. Hansı ${variantPlural[label] ?? 'variantlar'} var?`)
  }
  return waLink(base)
}

export const generalMessage = 'Salam! İdman qidası seçmək istəyirəm.'
