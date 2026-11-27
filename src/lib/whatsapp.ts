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
  const variantPart = variant && product.variants ? `, ${product.variants.label} ${variant.toLowerCase()}` : ''

  if (product.status === 'soon') {
    return `Здравствуйте! Когда будет в наличии ${title}${variantPart}? Хочу заказать.`
  }
  const preorder = product.status === 'preorder' ? ' (под заказ)' : ''
  return `Здравствуйте! Хочу заказать: ${title}${variantPart}${preorder}`
}

export function orderLink(product: Product, variant?: string): string {
  return waLink(orderMessage(product, variant))
}

const variantPlural: Record<string, string> = { вкус: 'вкусы', цвет: 'цвета', размер: 'размеры' }

/**
 * Заказ прямо из карточки каталога — без выбора вкуса.
 * Если вариантов несколько, в сообщении сразу вопрос «Какие есть вкусы?», уточняют в чате.
 */
export function quickOrderLink(product: Product): string {
  const values = product.variants?.values ?? []
  if (values.length === 1) return orderLink(product, values[0])

  const base = orderMessage(product)
  if (values.length > 1 && product.status !== 'soon') {
    const label = product.variants?.label ?? ''
    return waLink(`${base}. Какие есть ${variantPlural[label] ?? 'варианты'}?`)
  }
  return waLink(base)
}

export const generalMessage = 'Здравствуйте! Хочу подобрать спортивное питание.'
