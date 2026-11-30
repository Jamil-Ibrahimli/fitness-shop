import type { Category, Product, ProductStatus } from './types'

export const categories: Category[] = [
  { id: 'protein', label: 'Protein' },
  { id: 'gainer', label: 'Geyner' },
  { id: 'creatine', label: 'Kreatin' },
  { id: 'amino', label: 'BCAA və amin turşuları', short: 'BCAA' },
  { id: 'health', label: 'Sağlamlıq' },
  { id: 'accessories', label: 'Aksesuarlar' },
]

export const statusLabels: Record<ProductStatus, string> = {
  'in-stock': 'Stokda var',
  preorder: 'Sifarişlə · 5–7 gün',
  soon: 'Tezliklə stokda',
}

/** Короткие подписи для карточек в узкой сетке. */
export const statusShort: Record<ProductStatus, string> = {
  'in-stock': 'Stokda var',
  preorder: 'Sifarişlə',
  soon: 'Tezliklə',
}

/** Пояснение к статусу — на странице товара и в каталоге. */
export const statusHints: Record<ProductStatus, string> = {
  'in-stock': 'Anbarda var, Bakı daxilində sifariş günü çatdırırıq.',
  preorder: '5–7 günə gətiririk. Sifariş eyni qaydada verilir, ön ödəniş tələb olunmur.',
  soon: 'Partiya artıq yoldadır. Yazın — gələn kimi xəbər verək.',
}

/**
 * Чтобы добавить товар — скопируй любой объект ниже и поменяй поля.
 * Фото положи в public/images/products/ и укажи путь в image.
 * variants.label пиши с маленькой буквы: 'dad' (вкус), 'rəng' (цвет), 'ölçü' (размер).
 */
export const products: Product[] = [
  {
    slug: 'on-gold-standard-whey',
    name: 'Gold Standard 100% Whey',
    brand: 'Optimum Nutrition',
    category: 'protein',
    status: 'in-stock',
    price: 155,
    weight: '2,27 kq',
    servings: 73,
    variants: {
      label: 'dad',
      values: ['İkiqat şokolad', 'Vanil', 'Çiyələk', 'Peçenye və krem'],
    },
    image: '/images/products/whey-protein-temp.webp', // временное фото, заменить на on-gold-standard-whey.jpg
    short: 'Klassik zərdab proteini. Qaşıqla qarışır, dadı bezdirmir.',
    note: [
      'Dünyada ən populyar zərdab proteini və bizdə ən çox sifariş edilən məhsul. İlk protein üçün yaxşı seçimdir: hətta suda da topasız qarışır, tərkibi partiyadan partiyaya dəyişmir.',
      'Bir porsiyada 24 q zülal var. Məşqdən sonra və ya yeməklər arasında, gündəlik zülal normanızı yeməklə tamamlaya bilmədikdə için.',
    ],
    perServing: { size: '30,4 q', protein: 24, calories: 120, carbs: 3, fat: 1.5, extra: [{ label: 'BCAA', value: '5,5 q' }] },
    isHit: true,
    featured: true,
    // ⚠ ПРИМЕР для показа дизайна — заменить реальными числами от друга или удалить эти 3 строки
    sold: 340,
    reviews: 128,
    rating: 4.9,
  },
  {
    slug: 'myprotein-impact-whey',
    name: 'Impact Whey Protein',
    brand: 'Myprotein',
    category: 'protein',
    status: 'in-stock',
    price: 69,
    weight: '1 kq',
    servings: 40,
    variants: { label: 'dad', values: ['Şokoladlı brauni', 'Duzlu karamel', 'Dadsız'] },
    image: '/images/products/whey-protein-temp.webp', // временное фото, заменить на myprotein-impact-whey.jpg
    short: 'Münasib qiymətə keyfiyyətli protein. Başlanğıc üçün yaxşı variant.',
    note: [
      'Kataloqumuzda bir qram zülalın qiymətinə görə ən sərfəli variantdır. Keyfiyyətdə geri qalmır, sadəcə brend üçün artıq ödəniş yoxdur.',
      '«Dadsız» variantı yulaf sıyığına və kəsmiyə əlavə etmək rahatdır — şirin bezdirəndə.',
    ],
    perServing: { size: '25 q', protein: 21, calories: 103, carbs: 1, fat: 1.9 },
    isHit: true,
  },
  {
    slug: 'dymatize-iso100',
    name: 'ISO100 Hydrolyzed',
    brand: 'Dymatize',
    category: 'protein',
    status: 'preorder',
    price: 189,
    weight: '2,27 kq',
    servings: 71,
    variants: { label: 'dad', values: ['Şokolad', 'Peçenye və krem', 'Meyvə lopaları'] },
    image: '/images/products/isolate-temp.webp', // временное фото, заменить на dymatize-iso100.jpg
    short: 'İzolyat: demək olar ki, laktoza və yağsız. Adi proteindən mədəsi narahat olanlar üçün.',
    note: [
      'Adi proteindən mədədə ağırlıq hiss edirsinizsə, səbəb çox güman ki, laktozadır. İzolyat daha çox təmizlənir, onu demək olar ki, hamı rahat qəbul edir.',
      'Adi zərdab proteinindən bahadır, amma qurutma dövründə, hər qram karbohidratı hesablayanda buna dəyər.',
    ],
    perServing: { size: '32 q', protein: 25, calories: 110, carbs: 1, fat: 0.5 },
    isHit: true,
  },
  {
    slug: 'casein-gold-standard',
    name: 'Gold Standard 100% Casein',
    brand: 'Optimum Nutrition',
    category: 'protein',
    status: 'soon',
    price: 145,
    weight: '1,82 kq',
    servings: 55,
    variants: { label: 'dad', values: ['Şokolad', 'Vanil'] },
    image: '/images/products/whey-protein-temp.webp', // временное фото, заменить на on-casein.jpg
    short: 'Gecə və ya yeməklər arasında uzun fasilə üçün yavaş həzm olunan zülal.',
    note: [
      'Kazein saatlarla həzm olunur, ona görə də gecə içilir. Puding kimi qatı alınır — qaşıqla yemək olar.',
      'Mütləq lazım olan məhsul deyil. Yeməkdən aldığınız zülal kifayətdirsə, onsuz da keçinmək olar.',
    ],
    perServing: { size: '34 q', protein: 24, calories: 120, carbs: 3, fat: 1 },
  },
  {
    slug: 'on-serious-mass',
    name: 'Serious Mass',
    brand: 'Optimum Nutrition',
    category: 'gainer',
    status: 'in-stock',
    price: 119,
    weight: '2,72 kq',
    servings: 8,
    variants: { label: 'dad', values: ['Şokolad', 'Vanil', 'Banan'] },
    image: '/images/products/on-serious-mass.jpg',
    short: 'Kalorini yeməklə toplaya bilməyən arıq insanlar üçün. Porsiyada 1250 kkal.',
    note: [
      'Geyner əsasən karbohidratdır. Yalnız kalorini yeməklə toplamaq həqiqətən çətin olanlara lazımdır: sürətli maddələr mübadiləsi, iştahsızlıq.',
      'Tam porsiyanı birdən içməyin — gün ərzində iki-üç qəbula bölün. Tez yağ toplamağa meyllisinizsə, geyner sizin üçün deyil, protein seçin.',
    ],
    perServing: { size: '334 q', protein: 50, calories: 1250, carbs: 252, fat: 4.5 },
    isHit: true,
  },
  {
    slug: 'bsn-true-mass',
    name: 'True-Mass',
    brand: 'BSN',
    category: 'gainer',
    status: 'preorder',
    price: 112,
    weight: '2,64 kq',
    servings: 16,
    variants: { label: 'dad', values: ['Şokoladlı süd kokteyli', 'Çiyələk'] },
    image: '/images/products/bsn-true-mass.jpg',
    short: 'Normal zülal payı olan geyner, sadəcə şəkər deyil.',
    note: [
      'Ucuz geynerlərdən fərqli olaraq, burada zülal bir neçə mənbədən gəlir və sadə şəkər azdır.',
      'Çəki yığmaq istəyən, amma yağ toplamaqdan çəkinənlər üçün yaxşı variantdır.',
    ],
    perServing: { size: '165 q', protein: 46, calories: 700, carbs: 90, fat: 15 },
  },
  {
    slug: 'on-micronized-creatine',
    name: 'Micronized Creatine Powder',
    brand: 'Optimum Nutrition',
    category: 'creatine',
    status: 'in-stock',
    price: 45,
    weight: '317 q',
    servings: 63,
    image: '/images/products/on-creatine.jpg',
    short: 'Təmiz monohidrat. İdmanda ən çox öyrənilmiş əlavə.',
    note: [
      'Gündə 5 qram, hər gün, istənilən vaxt. Yükləmə və tsikllər lazım deyil — bunlar köhnə miflərdir.',
      'İlk həftələrdə çəki 1–2 kq arta bilər: bu, əzələlərdəki sudur, yağ deyil. Güc artımı təxminən bir aya hiss olunur.',
    ],
    perServing: { size: '5 q', extra: [{ label: 'Kreatin monohidrat', value: '5 q' }] },
    isHit: true,
  },
  {
    slug: 'xtend-bcaa',
    name: 'Xtend Original BCAA',
    brand: 'Scivation',
    category: 'amino',
    status: 'in-stock',
    price: 65,
    weight: '420 q',
    servings: 30,
    variants: { label: 'dad', values: ['Qarpız', 'Manqo', 'Limon-laym'] },
    image: '/images/products/xtend-bcaa.jpg',
    short: 'Məşq zamanı dadlı içki. Açığı: mütləq lazım olan əlavə deyil.',
    note: [
      'Zülal normanız yemək və proteinlə ödənirsə, BCAA mütləq deyil. Amma çoxları üçün məşqdə su içmək belə daha asandır — bu da artıq faydadır.',
      'Səhər ac qarına və ya uzun kardio zamanı rahatdır.',
    ],
    perServing: {
      size: '13 q',
      calories: 0,
      extra: [
        { label: 'BCAA 2:1:1', value: '7 q' },
        { label: 'Elektrolitlər', value: '1 q' },
      ],
    },
  },
  {
    slug: 'now-omega-3',
    name: 'Omega-3 1000 mq',
    brand: 'NOW Foods',
    category: 'health',
    status: 'soon',
    price: 35,
    servings: 100,
    image: '/images/products/now-omega-3.jpg',
    short: 'Balığı az yeyirsinizsə — ürək və oynaqlar üçün balıq yağı.',
    note: [
      'Balığı həftədə iki dəfədən az yeyirsinizsə, omeqa faydalı olacaq. Yemək zamanı 2–3 kapsul.',
      'Bu, əzələ üçün deyil, ümumi sağlamlıq üçündür. Amma zaldakı yüklənmələrdə oynaqlarınız minnətdar olacaq.',
    ],
    perServing: {
      size: '1 kapsul',
      calories: 10,
      fat: 1,
      extra: [
        { label: 'EPA', value: '180 mq' },
        { label: 'DHA', value: '120 mq' },
      ],
    },
  },
  {
    slug: 'shaker-700',
    name: 'Torlu şeyker',
    brand: 'ABCFORM',
    category: 'accessories',
    status: 'in-stock',
    price: 15,
    weight: '700 ml',
    variants: { label: 'rəng', values: ['Qara', 'Şəffaf'] },
    image: '/images/products/shaker-700.jpg',
    short: 'Çantada axmır, tor topaları dağıdır.',
    note: [
      'Çantaya başıaşağı atsanız belə axmır. Tor çıxarılır, rahat yuyulur, iy saxlamır.',
    ],
  },
  {
    slug: 'lifting-straps',
    name: 'Dartma lyamkaları',
    brand: 'ABCFORM',
    category: 'accessories',
    status: 'in-stock',
    price: 20,
    variants: { label: 'rəng', values: ['Qara', 'Qırmızı'] },
    image: '/images/products/lifting-straps.jpg',
    short: 'Ölü dartı və dartmalarda tutuş zəif yer olmaqdan çıxır.',
    note: [
      'Adətən tutuş beldən əvvəl yorulur. Lyamkalar bu problemi aradan qaldırır — bel sona qədər işləyir.',
      'Hər yanaşmada taxmayın: isinməni onlarsız edin ki, tutuşunuz da güclənsin.',
    ],
  },
  {
    slug: 'resistance-bands',
    name: 'Rezin lentlər dəsti, 5 ədəd',
    brand: 'ABCFORM',
    category: 'accessories',
    status: 'preorder',
    price: 38,
    image: '/images/products/resistance-bands.jpg',
    short: 'İsinmə, sağrı əzələləri, evdə və səfərdə məşqlər üçün.',
    note: [
      'Beş müqavimət səviyyəsi — çiyinlərin isinməsindən yüklü çömbəlməyə qədər. Səfərə zalın əvəzinə götürmək rahatdır.',
    ],
  },
]

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getCategoryLabel(id: string): string {
  return categories.find((c) => c.id === id)?.label ?? ''
}
