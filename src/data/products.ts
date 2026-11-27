import type { Category, Product, ProductStatus } from './types'

export const categories: Category[] = [
  { id: 'protein', label: 'Протеин' },
  { id: 'gainer', label: 'Гейнер' },
  { id: 'creatine', label: 'Креатин' },
  { id: 'amino', label: 'BCAA и аминокислоты' },
  { id: 'health', label: 'Здоровье' },
  { id: 'accessories', label: 'Аксессуары' },
]

export const statusLabels: Record<ProductStatus, string> = {
  'in-stock': 'В наличии',
  preorder: 'Под заказ · 5–7 дней',
  soon: 'Скоро в наличии',
}

/** Короткие подписи для карточек в узкой сетке. */
export const statusShort: Record<ProductStatus, string> = {
  'in-stock': 'В наличии',
  preorder: 'Под заказ',
  soon: 'Скоро',
}

/** Пояснение к статусу — на странице товара и в каталоге. */
export const statusHints: Record<ProductStatus, string> = {
  'in-stock': 'Есть на складе, доставим по Баку в день заказа.',
  preorder: 'Привезём за 5–7 дней. Заказывается так же, без предоплаты.',
  soon: 'Партия уже в пути. Напиши — сообщим, как только приедет.',
}

/**
 * Чтобы добавить товар — скопируй любой объект ниже и поменяй поля.
 * Фото положи в public/images/products/ и укажи путь в image.
 */
export const products: Product[] = [
  {
    slug: 'on-gold-standard-whey',
    name: 'Gold Standard 100% Whey',
    brand: 'Optimum Nutrition',
    category: 'protein',
    status: 'in-stock',
    price: 155,
    weight: '2,27 кг',
    servings: 73,
    variants: {
      label: 'вкус',
      values: ['Двойной шоколад', 'Ваниль', 'Клубника', 'Печенье с кремом'],
    },
    image: '/images/products/whey-protein-temp.webp', // временное фото, заменить на on-gold-standard-whey.jpg
    short: 'Классика сывороточного протеина. Мешается ложкой, вкус не надоедает.',
    note: [
      'Самый популярный сывороточный протеин в мире и самый частый заказ у нас. Хороший выбор для первого протеина: размешивается без комков даже в воде, состав стабильный от партии к партии.',
      'Одна порция — 24 г белка. Пей после тренировки или между приёмами пищи, когда до нормы белка не дотягиваешь едой.',
    ],
    perServing: { size: '30,4 г', protein: 24, calories: 120, carbs: 3, fat: 1.5, extra: [{ label: 'BCAA', value: '5,5 г' }] },
    isHit: true,
  },
  {
    slug: 'myprotein-impact-whey',
    name: 'Impact Whey Protein',
    brand: 'Myprotein',
    category: 'protein',
    status: 'in-stock',
    price: 69,
    weight: '1 кг',
    servings: 40,
    variants: { label: 'вкус', values: ['Шоколадный брауни', 'Солёная карамель', 'Без вкуса'] },
    image: '/images/products/whey-protein-temp.webp', // временное фото, заменить на myprotein-impact-whey.jpg
    short: 'Нормальный протеин за адекватные деньги. Хороший вариант на старт.',
    note: [
      'Самый выгодный по цене за грамм белка в нашем каталоге. По качеству не уступает, просто без переплаты за бренд.',
      'Вариант «без вкуса» удобно добавлять в овсянку и творог, если сладкое надоело.',
    ],
    perServing: { size: '25 г', protein: 21, calories: 103, carbs: 1, fat: 1.9 },
    isHit: true,
  },
  {
    slug: 'dymatize-iso100',
    name: 'ISO100 Hydrolyzed',
    brand: 'Dymatize',
    category: 'protein',
    status: 'preorder',
    price: 189,
    weight: '2,27 кг',
    servings: 71,
    variants: { label: 'вкус', values: ['Шоколад', 'Печенье с кремом', 'Фруктовые хлопья'] },
    image: '/images/products/isolate-temp.webp', // временное фото, заменить на dymatize-iso100.jpg
    short: 'Изолят: почти без лактозы и жиров. Для тех, кого пучит от обычного.',
    note: [
      'Если от обычного протеина тяжело в животе — скорее всего, дело в лактозе. Изолят очищен сильнее, его переносят почти все.',
      'Дороже обычного сывороточного, но на сушке, когда считаешь каждый грамм углеводов, оно того стоит.',
    ],
    perServing: { size: '32 г', protein: 25, calories: 110, carbs: 1, fat: 0.5 },
    isHit: true,
  },
  {
    slug: 'casein-gold-standard',
    name: 'Gold Standard 100% Casein',
    brand: 'Optimum Nutrition',
    category: 'protein',
    status: 'soon',
    price: 145,
    weight: '1,82 кг',
    servings: 55,
    variants: { label: 'вкус', values: ['Шоколад', 'Ваниль'] },
    image: '/images/products/whey-protein-temp.webp', // временное фото, заменить на on-casein.jpg
    short: 'Медленный белок на ночь или на долгий перерыв между едой.',
    note: [
      'Казеин усваивается часами, поэтому его пьют на ночь. Получается густой, как пудинг, — можно есть ложкой.',
      'Не обязательная вещь. Если с белком из еды всё в порядке, можно обойтись без него.',
    ],
    perServing: { size: '34 г', protein: 24, calories: 120, carbs: 3, fat: 1 },
  },
  {
    slug: 'on-serious-mass',
    name: 'Serious Mass',
    brand: 'Optimum Nutrition',
    category: 'gainer',
    status: 'in-stock',
    price: 119,
    weight: '2,72 кг',
    servings: 8,
    variants: { label: 'вкус', values: ['Шоколад', 'Ваниль', 'Банан'] },
    image: '/images/products/on-serious-mass.jpg',
    short: 'Для худых, кто не может наесть калории. 1250 ккал в порции.',
    note: [
      'Гейнер — это в основном углеводы. Нужен только тем, кому реально тяжело набрать калории едой: быстрый обмен, нет аппетита.',
      'Полную порцию сразу не пей — раздели на два-три приёма за день. Если склонен быстро набирать жир, гейнер не для тебя, бери протеин.',
    ],
    perServing: { size: '334 г', protein: 50, calories: 1250, carbs: 252, fat: 4.5 },
    isHit: true,
  },
  {
    slug: 'bsn-true-mass',
    name: 'True-Mass',
    brand: 'BSN',
    category: 'gainer',
    status: 'preorder',
    price: 112,
    weight: '2,64 кг',
    servings: 16,
    variants: { label: 'вкус', values: ['Шоколадный молочный коктейль', 'Клубника'] },
    image: '/images/products/bsn-true-mass.jpg',
    short: 'Гейнер с нормальной долей белка, не просто сахар.',
    note: [
      'В отличие от дешёвых гейнеров, тут белок из нескольких источников и меньше простого сахара.',
      'Хороший вариант, если хочешь набирать, но боишься заплыть.',
    ],
    perServing: { size: '165 г', protein: 46, calories: 700, carbs: 90, fat: 15 },
  },
  {
    slug: 'on-micronized-creatine',
    name: 'Micronized Creatine Powder',
    brand: 'Optimum Nutrition',
    category: 'creatine',
    status: 'in-stock',
    price: 45,
    weight: '317 г',
    servings: 63,
    image: '/images/products/on-creatine.jpg',
    short: 'Чистый моногидрат. Самая изученная добавка в спорте.',
    note: [
      '5 грамм в день, каждый день, в любое время. Без загрузок и циклов — это всё мифы из нулевых.',
      'Первые недели вес может прибавить 1–2 кг: это вода в мышцах, а не жир. Сила растёт заметно через месяц.',
    ],
    perServing: { size: '5 г', extra: [{ label: 'Креатин моногидрат', value: '5 г' }] },
    isHit: true,
  },
  {
    slug: 'xtend-bcaa',
    name: 'Xtend Original BCAA',
    brand: 'Scivation',
    category: 'amino',
    status: 'in-stock',
    price: 65,
    weight: '420 г',
    servings: 30,
    variants: { label: 'вкус', values: ['Арбуз', 'Манго', 'Лимон-лайм'] },
    image: '/images/products/xtend-bcaa.jpg',
    short: 'Вкусный напиток на тренировку. Честно: не обязательная добавка.',
    note: [
      'Если норма белка закрыта едой и протеином, BCAA не обязательны. Но многим так проще пить воду на тренировке — и это уже польза.',
      'Удобно на голодный желудок с утра или на долгих кардио.',
    ],
    perServing: {
      size: '13 г',
      calories: 0,
      extra: [
        { label: 'BCAA 2:1:1', value: '7 г' },
        { label: 'Электролиты', value: '1 г' },
      ],
    },
  },
  {
    slug: 'now-omega-3',
    name: 'Omega-3 1000 мг',
    brand: 'NOW Foods',
    category: 'health',
    status: 'soon',
    price: 35,
    servings: 100,
    image: '/images/products/now-omega-3.jpg',
    short: 'Рыбий жир для сердца и суставов, если рыбу ешь редко.',
    note: [
      'Если рыбу ешь реже двух раз в неделю — омега пригодится. По 2–3 капсулы во время еды.',
      'Это не про мышцы, а про общее здоровье. Но при нагрузках в зале суставы скажут спасибо.',
    ],
    perServing: {
      size: '1 капсула',
      calories: 10,
      fat: 1,
      extra: [
        { label: 'EPA', value: '180 мг' },
        { label: 'DHA', value: '120 мг' },
      ],
    },
  },
  {
    slug: 'shaker-700',
    name: 'Шейкер с сеткой 700 мл',
    brand: 'FORMA',
    category: 'accessories',
    status: 'in-stock',
    price: 15,
    weight: '700 мл',
    variants: { label: 'цвет', values: ['Чёрный', 'Прозрачный'] },
    image: '/images/products/shaker-700.jpg',
    short: 'Не течёт в сумке, сетка разбивает комки.',
    note: [
      'Не протекает, даже если бросить в сумку вверх ногами. Сетка вынимается и нормально моется, запах не держит.',
    ],
  },
  {
    slug: 'lifting-straps',
    name: 'Лямки для тяги',
    brand: 'FORMA',
    category: 'accessories',
    status: 'in-stock',
    price: 20,
    variants: { label: 'цвет', values: ['Чёрный', 'Красный'] },
    image: '/images/products/lifting-straps.jpg',
    short: 'Хват перестаёт быть слабым местом в становой и тягах.',
    note: [
      'Хват обычно сдаётся раньше спины. Лямки снимают эту проблему — спина работает до конца.',
      'Не надевай на каждый подход: разминку делай без них, чтобы хват тоже рос.',
    ],
  },
  {
    slug: 'resistance-bands',
    name: 'Набор резинок, 5 штук',
    brand: 'FORMA',
    category: 'accessories',
    status: 'preorder',
    price: 38,
    image: '/images/products/resistance-bands.jpg',
    short: 'Разминка, ягодицы, тренировки дома и в поездках.',
    note: [
      'Пять уровней сопротивления — от разминки плеч до приседаний с нагрузкой. Удобно брать в поездки вместо зала.',
    ],
  },
]

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getCategoryLabel(id: string): string {
  return categories.find((c) => c.id === id)?.label ?? ''
}
