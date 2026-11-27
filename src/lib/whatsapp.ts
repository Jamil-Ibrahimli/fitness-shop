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

export const generalMessage = 'Здравствуйте! Хочу подобрать спортивное питание.'
