import type { Product } from '../data/types'
import { formatPrice } from './format.ts'

/** «Optimum Nutrition Gold Standard» или просто «Gold Standard», если бренд не указан. */
export function fullName(product: Product): string {
  return [product.brand, product.name].filter(Boolean).join(' ')
}

/**
 * Заголовок и описание страницы товара. Одни и те же — во вкладке браузера (usePageMeta)
 * и в HTML, который собирает scripts/prerender.mjs для Google и превью в мессенджерах.
 */
export function productMeta(product: Product): { title: string; description: string } {
  return {
    title: `${product.name} — ${formatPrice(product.price)}`,
    description: [`${fullName(product)}${product.weight ? `, ${product.weight}` : ''}.`, product.short, 'Sifariş WhatsApp-da.']
      .filter(Boolean)
      .join(' '),
  }
}

/**
 * Язык для текста, который показывается КАПСОМ.
 * Сайт на азербайджанском (lang="az"), и браузер в капсе пишет «i» как «İ» с точкой.
 * Для латинских названий без азербайджанских букв ставим 'en' → «MICRONIZED», а не «MİCRONİZED».
 */
export function capsLang(text: string): 'en' | undefined {
  return /^[\x20-\x7E]*$/.test(text) ? 'en' : undefined
}
