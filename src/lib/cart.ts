import { useSyncExternalStore } from 'react'
import { getProduct } from '../data/products'
import type { Product } from '../data/types'

/**
 * Корзина. Хранится в браузере (localStorage): закрыли сайт, вернулись — товары на месте.
 * На сервер ничего не уходит: в конце из корзины собирается одно сообщение в WhatsApp.
 */

export interface CartItem {
  slug: string
  /** Выбранный вкус / цвет, если у товара есть варианты. */
  variant?: string
  qty: number
}

/** Строка корзины вместе с товаром — для показа. */
export interface CartLine extends CartItem {
  product: Product
}

const KEY = 'abcform-cart'
const MAX_QTY = 20

const sameLine = (a: CartItem, slug: string, variant?: string) => a.slug === slug && a.variant === variant

function read(): CartItem[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    if (!Array.isArray(raw)) return []
    // товары, которых больше нет в каталоге, тихо выбрасываем
    return raw
      .filter((i) => i && typeof i.slug === 'string' && getProduct(i.slug))
      .map((i) => ({
        slug: i.slug,
        variant: typeof i.variant === 'string' ? i.variant : undefined,
        qty: Math.min(MAX_QTY, Math.max(1, Math.round(Number(i.qty)) || 1)),
      }))
  } catch {
    return []
  }
}

let items: CartItem[] = typeof window === 'undefined' ? [] : read()
const listeners = new Set<() => void>()
const EMPTY: CartItem[] = []

function commit(next: CartItem[]) {
  items = next
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // приватный режим / переполнено — корзина просто не запомнится после закрытия
  }
  listeners.forEach((l) => l())
}

function subscribe(cb: () => void) {
  listeners.add(cb)
  // корзина, изменённая в другой вкладке
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      items = read()
      cb()
    }
  }
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(cb)
    window.removeEventListener('storage', onStorage)
  }
}

export function addToCart(slug: string, variant?: string, qty = 1) {
  const found = items.find((i) => sameLine(i, slug, variant))
  commit(
    found
      ? items.map((i) => (i === found ? { ...i, qty: Math.min(MAX_QTY, i.qty + qty) } : i))
      : [...items, { slug, variant, qty }],
  )
}

export function setQty(slug: string, variant: string | undefined, qty: number) {
  if (qty < 1) return removeFromCart(slug, variant)
  commit(items.map((i) => (sameLine(i, slug, variant) ? { ...i, qty: Math.min(MAX_QTY, qty) } : i)))
}

export function removeFromCart(slug: string, variant?: string) {
  commit(items.filter((i) => !sameLine(i, slug, variant)))
}

export function clearCart() {
  commit([])
}

export const cartMax = MAX_QTY

/** Корзина: строки с товарами, количество штук и сумма. */
export function useCart() {
  const list = useSyncExternalStore(
    subscribe,
    () => items,
    // на сервере и при «оживлении» страницы корзина пуста — иначе разметка не совпадёт
    () => EMPTY,
  )
  const lines: CartLine[] = list.flatMap((i) => {
    const product = getProduct(i.slug)
    return product ? [{ ...i, product }] : []
  })
  const count = lines.reduce((n, l) => n + l.qty, 0)
  const total = lines.reduce((sum, l) => sum + l.qty * l.product.price, 0)
  return { lines, count, total }
}
