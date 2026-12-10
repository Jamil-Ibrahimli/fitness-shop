export type ProductStatus = 'in-stock' | 'preorder' | 'soon'

export type CategoryId =
  | 'protein'
  | 'gainer'
  | 'creatine'
  | 'amino'
  | 'preworkout'
  | 'health'
  | 'men'
  | 'accessories'

export interface Category {
  id: CategoryId
  label: string
  /** Короткое название для маленьких плиток на главной (если полное длинное). */
  short?: string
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

/**
 * Товар.
 * ОБЯЗАТЕЛЬНО: slug, name, category, status, price.
 * Всё остальное — по желанию. Не заполнил — блок на сайте просто не покажется.
 */
export interface Product {
  /** Часть адреса: /catalog/<slug>. Латиница, через дефис. */
  slug: string
  name: string
  category: CategoryId
  status: ProductStatus
  /** Цена в манатах. */
  price: number

  /* ---------- необязательные ---------- */

  /** Путь от корня сайта: /images/products/<файл>. Нет фото — будет заглушка. */
  image?: string
  brand?: string
  /** Вес или объём упаковки: «2,27 кг», «700 мл». */
  weight?: string
  servings?: number
  /** Вкусы / цвета на выбор. */
  variants?: ProductVariants
  /** Одна строка для карточки. */
  short?: string
  /** Пара абзацев описания от имени магазина. */
  note?: string[]
  /** Состав на порцию — только если точно знаешь (с этикетки). */
  perServing?: PerServing
  /* ---------- показатели доверия для блока хитов на главной — ТОЛЬКО реальные числа ---------- */
  /** Сколько штук продано → «340+ satılıb». */
  sold?: number
  /** Сколько положительных отзывов → «128 müsbət rəy». */
  reviews?: number
  /** Средняя оценка из 5 → «4,9 ★». */
  rating?: number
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
  /** Логотип в шапке из двух частей: первая крупная и чёрная, вторая серая и мельче. */
  logoParts?: [string, string]
  city: string
  tagline: string
  description: string
  /**
   * Адрес сайта без слеша в конце, например https://abcform.netlify.app.
   * Нужен для превью ссылок и карты сайта. При сборке на Netlify берётся сам (переменная URL), это — запасной.
   */
  siteUrl?: string
  /** Номер для wa.me: только цифры, с кодом страны. */
  whatsapp: string
  /** Номер для показа на сайте. */
  phoneDisplay: string
  hours: string
  socials: Social[]
}
