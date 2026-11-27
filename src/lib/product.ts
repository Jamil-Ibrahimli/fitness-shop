import type { Product } from '../data/types'

/** «Optimum Nutrition Gold Standard» или просто «Gold Standard», если бренд не указан. */
export function fullName(product: Product): string {
  return [product.brand, product.name].filter(Boolean).join(' ')
}
