export type ProductStatus = 'in-stock' | 'preorder' | 'soon'

export type CategoryId =
  | 'protein'
  | 'gainer'
  | 'creatine'
  | 'amino'
  | 'health'
  | 'accessories'

export interface Category {
  id: CategoryId
  label: string
}

/** Выбор перед заказом: вкус, цвет, размер. */
export interface ProductVariants {
  /** Подпись в нижнем регистре: «вкус», «цвет». Попадает в сообщение WhatsApp. */
  label: string
  values: string[]
}

export interface NutritionFact {
  label: string
  value: string
}

export interface PerServing {
  /** Размер порции, например «30 г» или «1 капсула». */
  size: string
  protein?: number
  calories?: number
  carbs?: number
  fat?: number
  /** Прочие строки: креатин, лейцин, EPA и т.д. */
  extra?: NutritionFact[]
}

export interface Product {
  /** Часть адреса: /catalog/<slug>. Латиница, через дефис. */
  slug: string
  name: string
  brand: string
  category: CategoryId
  status: ProductStatus
  /** Цена в манатах. */
  price: number
  /** Вес или объём упаковки: «2,27 кг», «700 мл». */
  weight?: string
  servings?: number
  variants?: ProductVariants
  /** Путь от корня сайта: /images/products/<файл>. Если файла нет — будет плейсхолдер. */
  image?: string
  /** Одна строка для карточки. */
  short: string
  /** Пара абзацев описания от имени магазина. */
  note: string[]
  perServing?: PerServing
  /** Показывать в «Хитах» на главной. */
  isHit?: boolean
}

export type GuideIllustration = 'plate' | 'protein' | 'clock' | 'scoops' | 'bolt'

export interface GuidePoint {
  title: string
  text: string
}

export interface Guide {
  slug: string
  title: string
  /** Короткий лид под заголовком. */
  lead: string
  readMinutes: number
  illustration: GuideIllustration
  points: GuidePoint[]
  /** Мягкая ссылка на товар в конце статьи. */
  related?: {
    productSlug: string
    text: string
  }
}

export interface FaqItem {
  q: string
  a: string[]
}

export interface Social {
  label: string
  url: string
  handle: string
}

export interface StoreInfo {
  /** Название магазина. */
  name: string
  city: string
  tagline: string
  description: string
  /** Номер для wa.me: только цифры, с кодом страны. */
  whatsapp: string
  /** Номер для показа на сайте. */
  phoneDisplay: string
  hours: string
  socials: Social[]
}
