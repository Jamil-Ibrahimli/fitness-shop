import type { Category, Product, ProductStatus } from './types'

export const categories: Category[] = [
  { id: 'protein', label: 'Protein' },
  { id: 'gainer', label: 'Geyner' },
  { id: 'creatine', label: 'Kreatin' },
  { id: 'amino', label: 'BCAA və amin turşuları', short: 'BCAA' },
  { id: 'preworkout', label: 'Məşqöncəsi' },
  { id: 'health', label: 'Sağlamlıq' },
  { id: 'men', label: 'Kişi sağlamlığı' },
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
  /* ================= РЕАЛЬНЫЕ ТОВАРЫ (по ссылкам друга) ================= */
  // Источник: iHerb, CGN-01059. Цена — с iHerb (временно, обсудить с другом).
  {
    slug: 'cgn-creatine-monohydrate',
    name: 'Sport Pure Creatine Monohydrate',
    brand: 'California Gold Nutrition',
    category: 'creatine',
    status: 'in-stock',
    price: 30.07,
    weight: '454 q',
    servings: 91,
    image: '/images/products/1111.avif',
    // ФЕЙК для портфолио — перед запуском заменить реальными числами или удалить
    sold: 680,
    reviews: 241,
    rating: 4.9,
    short: 'Təmiz kreatin monohidrat, dadsız. Hər porsiyada 5 q.',
    note: [
      'Tərkibində kreatin monohidratdan başqa heç nə yoxdur. Dadsızdır — suya, protein kokteylinə və ya istənilən içkiyə qatın, dadı dəyişmir.',
      'Gündə 1 ölçü qaşığı (5 q) 200–250 ml su və ya başqa içki ilə. Şeyker və ya blenderdə daha yaxşı qarışır.',
      'Kreatin əzələ kütləsini, gücü və dözümlülüyü artırmağa kömək edir və idmanda ən çox öyrənilmiş əlavələrdən biridir. Qlütensiz, soyasız, süni rəng və dadlandırıcı yoxdur. Üçüncü tərəf laboratoriyasında yoxlanılıb.',
    ],
    perServing: { size: '1 ölçü qaşığı (5 q)', extra: [{ label: 'Kreatin monohidrat', value: '5 q' }] },
  },
  // Источник: iHerb, CGN-02284. Цена — обычная с iHerb (там сейчас скидка: 19,46 ₼).
  {
    slug: 'cgn-zinc-magnesium-b6',
    name: 'Sport Zinc, Magnesium & Vitamin B6',
    brand: 'California Gold Nutrition',
    category: 'health',
    status: 'in-stock',
    price: 22.89,
    weight: '90 kapsul',
    servings: 30,
    image: '/images/products/2222.avif',
    short: 'Sink, maqnezium və B6 vitamini bir yerdə. Aktiv məşq edənlər üçün.',
    note: [
      'Aktiv həyat tərzi üçün üç vacib mikroelement bir qutuda: maqnezium, sink və B6 vitamini. Əzələ gücünü və məşqdən sonra bərpanı dəstəkləməyə kömək edir.',
      'Kişilər gündə 3 kapsul, qadınlar 2 kapsul — yatmazdan əvvəl qəbul edin. Qutu kişilər üçün 30 günə, qadınlar üçün 45 günə çatır. Qadın porsiyasında (2 kapsul): maqnezium 300 mq, sink 20 mq, B6 vitamini 7 mq.',
      'Vegetarian kapsul. Qlütensiz, soyasız, GMO-suz, halal. Qəbuldan əvvəl həkimlə məsləhətləşməyiniz tövsiyə olunur.',
    ],
    perServing: {
      size: '3 kapsul (kişilər)',
      extra: [
        { label: 'Maqnezium (sitrat və oksid)', value: '450 mq' },
        { label: 'Sink (monometionin və aspartat)', value: '30 mq' },
        { label: 'B6 vitamini (piridoksin)', value: '10,5 mq' },
      ],
    },
  },
  // Источник: iHerb, CGN-01349. Цена — обычная с iHerb (там сейчас акция −41%: 49,86 ₼).
  // Ваниль на iHerb — другой продукт (Vegan Protein на горохе и рисе), сюда не включён.
  {
    slug: 'cgn-plant-based-protein',
    name: 'Sport Plant-Based Protein',
    brand: 'California Gold Nutrition',
    category: 'protein',
    status: 'in-stock',
    price: 84.35,
    weight: '907 q',
    servings: 29,
    image: '/images/products/3333.avif',
    variants: { label: 'dad', values: ['Darçınlı bulka', 'Təbii şokolad'] },
    short: 'Bitki zülalı, süd məhsulu yoxdur. Porsiyada 20 q zülal, yüngül həzm olunur.',
    note: [
      'Tamamilə bitki mənşəli protein: noxud zülalı izolyatı, orqanik qəhvəyi düyü zülalı, kətan və çiya toxumu, cücərdilmiş qara düyü. Vegan və süd məhsulu qəbul etməyənlər üçün yaxşı seçimdir.',
      'Tərkibindəki həzm fermentləri sayəsində yüngül həzm olunur. Kətan və çiya toxumu təbii omeqa-3, lif və minerallar verir, əlavə olaraq meyvə-tərəvəz qarışığı var.',
      'Gündə 1 ölçü qaşığı (31 q) 240 ml su və ya istədiyiniz içki ilə. Əvvəlcə maye, sonra toz tökün — şeykerdə və ya blenderdə daha yaxşı qarışır. Süni rəng, dad və şirinləşdirici yoxdur; qlütensiz, soyasız, halal.',
    ],
    perServing: {
      size: '1 ölçü qaşığı (31 q)',
      protein: 20,
      calories: 120,
      carbs: 5,
      fat: 2.5,
      extra: [
        { label: 'BCAA (təbii)', value: '3,8 q' },
        { label: 'Lif', value: '2 q' },
        { label: 'Şəkər', value: '1 q' },
      ],
    },
  },
  // Источник: iHerb, CGN-01032. Цена — с iHerb (временно, обсудить с другом).
  // Есть ещё размеры 206 г (30,16 ₼) и 997 г (133,41 ₼) — не добавлены.
  {
    slug: 'cgn-collagenup',
    name: 'CollagenUP Marine Collagen + Hyaluronic Acid',
    brand: 'California Gold Nutrition',
    category: 'health',
    status: 'in-stock',
    price: 67.34,
    weight: '464 q',
    servings: 93,
    image: '/images/products/4444.avif',
    short: 'Hidrolizə olunmuş balıq kollageni, hialuron turşusu və C vitamini. Dadsız.',
    note: [
      'Dəniz mənşəli hidrolizə olunmuş kollagen (I və III tip), hialuron turşusu və C vitamini bir yerdə. Saç, dəri, dırnaq, oynaq və sümüklərin sağlamlığını dəstəkləməyə kömək edir.',
      'Kollagen fermentlə kiçik peptidlərə parçalanıb, ona görə yaxşı mənimsənilir. C vitamini orqanizmdə kollagenin əmələ gəlməsində iştirak edir. Dadsızdır — su, şirə, qəhvə və ya kokteylə qatın.',
      'Gündə 1 ölçü qaşığı (5 q) 180–240 ml otaq temperaturlu su və ya şirə ilə. Ac qarına — yeməkdən ən azı 1 saat əvvəl və ya 2 saat sonra qəbul edin. Tərkibində balıq var. Qlütensiz, soyasız, GMO-suz.',
    ],
    perServing: {
      size: '1 ölçü qaşığı (5 q)',
      protein: 4,
      calories: 20,
      extra: [
        { label: 'Dəniz kollageni (hidrolizə olunmuş)', value: '5 q' },
        { label: 'C vitamini', value: '90 mq' },
        { label: 'Hialuron turşusu', value: '60 mq' },
      ],
    },
  },
  // Источник: iHerb, BSN-00742. Цена — с iHerb (временно, обсудить с другом).
  // Cookies & Cream есть только в 1,32 кг (нет в наличии) — не добавлен.
  {
    slug: 'bsn-syntha-6',
    name: 'Syntha-6 Ultra Premium Protein Matrix',
    brand: 'BSN',
    category: 'protein',
    status: 'in-stock',
    price: 193.16,
    weight: '2,27 kq',
    servings: 48,
    image: '/images/products/5555.avif',
    // ФЕЙК для портфолио — перед запуском заменить реальными числами или удалить
    sold: 290,
    reviews: 112,
    rating: 4.8,
    variants: {
      label: 'dad',
      values: ['Şokoladlı tort xəmiri', 'Şokoladlı milkşeyk', 'Çiyələkli milkşeyk', 'Vanilli dondurma'],
    },
    short: 'Zərdab və kazein qarışığı, porsiyada 22 q zülal. Günün istənilən vaxtı üçün.',
    note: [
      'Altı növ süd zülalının qarışığı: zərdab konsentratı, izolyatı və hidrolizatı, misellar kazein və kalsium kazeinat. Zülallar fərqli sürətlə mənimsənilir, ona görə həm məşqdən sonra, həm də gün ərzində və gecə qəbul etmək olar.',
      'Hər porsiyada 22 q zülal və 10 q əvəzolunmaz amin turşusu. Tərkibində orta zəncirli triqliseridlər (MCT) və 7 q lif var. Qatı, kremli dadı ilə tanınır — kokteyli milkşeykə bənzəyir.',
      'Gündə 1 ölçü qaşığı (47 q) 120–150 ml soyuq su və ya istədiyiniz içki ilə. Daha çox zülal və daha dadlı kokteyl üçün az yağlı südlə qarışdırın. Tərkibində süd və soya var.',
    ],
    perServing: {
      size: '1 ölçü qaşığı (47 q)',
      protein: 22,
      calories: 190,
      carbs: 15,
      fat: 5,
      extra: [
        { label: 'Əvəzolunmaz amin turşuları (təbii)', value: '10 q' },
        { label: 'Lif', value: '7 q' },
        { label: 'Şəkər', value: '3 q' },
      ],
    },
  },
  // Источник: iHerb, JKF-00067. Цена — с iHerb (временно, обсудить с другом).
  // Fruit Punch весит 225 г (Blueberry — 216 г).
  {
    slug: 'jacked-factory-nitrosurge-shred',
    name: 'Nitrosurge Shred Pre-Workout',
    brand: 'Jacked Factory',
    category: 'preworkout',
    status: 'in-stock',
    price: 38.77,
    weight: '216–225 q',
    servings: 30,
    image: '/images/products/6666.avif',
    // ФЕЙК для портфолио — перед запуском заменить реальными числами или удалить
    sold: 230,
    reviews: 87,
    rating: 4.7,
    variants: { label: 'dad', values: ['Qaragilə limonadı', 'Meyvə punçu'] },
    short: 'Məşqdən əvvəl enerji, diqqət və pamp. Tərkibində kofein və L-karnitin var.',
    note: [
      'Məşqöncəsi kompleks və yağ yandırıcı bir yerdə. L-sitrullin və beta-alanin məşq zamanı pampı və dözümlülüyü artırmağa, kofein və L-teanin enerji və diqqəti saxlamağa, asetil-L-karnitin isə qurumaq dövründə köməyə gəlir.',
      'Məşqdən 30–40 dəqiqə əvvəl 1 ölçü qaşığı (7,2 q) 180–240 ml su ilə qarışdırın. Daha güclü təsir üçün 2 ölçü qaşığı 350–470 ml su ilə. Gündə 2 ölçü qaşığından çox qəbul etməyin.',
      'Bir ölçü qaşığında 180 mq kofein var — axşam saatlarında ehtiyatlı olun. Yalnız 18 yaşdan yuxarı sağlam şəxslər üçündür. Hamiləlik və əmizdirmə dövründə əvvəlcə həkimlə məsləhətləşin.',
    ],
    perServing: {
      size: '1 ölçü qaşığı (7,2 q)',
      extra: [
        { label: 'L-sitrullin', value: '2 q' },
        { label: 'Beta-alanin', value: '1,6 q' },
        { label: 'Asetil-L-karnitin', value: '1 q' },
        { label: 'Kofein', value: '180 mq' },
        { label: 'L-teanin', value: '90 mq' },
        { label: 'Teobromin', value: '50 mq' },
        { label: 'Qara istiot ekstraktı (BioPerine)', value: '2,5 mq' },
      ],
    },
  },
  // Источник: iHerb, SOR-04705. Цена — обычная с iHerb (там сейчас скидка −15%: 10,53 ₼).
  {
    slug: 'solaray-bio-zinc',
    name: 'Bio Zinc 15 mq',
    brand: 'Solaray',
    category: 'health',
    status: 'in-stock',
    price: 12.39,
    weight: '100 kapsul',
    servings: 100,
    image: '/images/products/7777.avif',
    short: 'Yaxşı mənimsənilən sink və B6 vitamini. Gündə 1 kapsul, qutu 100 günə çatır.',
    note: [
      'Sinkin üç forması bir kapsulda: sitrat, pikolinat və amin turşusu xelatı. Bu birləşmə sinkin daha yaxşı mənimsənilməsi üçün hazırlanıb. Əlavə olaraq B6 vitamini var.',
      'Sink immun və hormon sisteminin, dərinin və hüceyrələrin normal işləməsini dəstəkləməyə kömək edir.',
      'Gündə 1 kapsul yeməklə və ya bir stəkan su ilə qəbul edin. Vegan kapsul. Qəbuldan əvvəl həkimlə məsləhətləşməyiniz tövsiyə olunur.',
    ],
    perServing: {
      size: '1 kapsul',
      extra: [
        { label: 'Sink (sitrat, pikolinat, xelat)', value: '15 mq' },
        { label: 'B6 vitamini (piridoksin)', value: '20 mq' },
      ],
    },
  },
  // Источник: iHerb, NOW-01652. Цена — с iHerb (временно, обсудить с другом).
  {
    slug: 'now-omega-3-fish-oil',
    name: 'Omega-3 Fish Oil 1000 mq',
    brand: 'NOW Foods',
    category: 'health',
    status: 'in-stock',
    price: 30.71,
    weight: '200 kapsul',
    servings: 100,
    image: '/images/products/8888.avif',
    short: 'Molekulyar distillə olunmuş balıq yağı. 2 kapsulda 360 mq EPA və 240 mq DHA.',
    note: [
      'Molekulyar distillə ilə təmizlənmiş balıq yağı konsentratı (hamsi, sardina, tunes). Ağır metallar, civə, PCB və dioksinlərə görə yoxlanılır. Omeqa-3 yağ turşuları EPA və DHA ürək-damar sisteminin sağlamlığını dəstəkləməyə kömək edir.',
      'Gündə 2 dəfə 2 kapsul yeməklə qəbul edin. Bu qaydada qutu 50 günə çatır.',
      'Kapsul mal jelatinindən hazırlanıb, halal. Tərkibində balıq var. Yalnız böyüklər üçündür; hamiləlik, əmizdirmə dövründə, dərman qəbul edirsinizsə və ya xəstəliyiniz varsa, əvvəlcə həkimlə məsləhətləşin.',
    ],
    perServing: {
      size: '2 kapsul',
      calories: 20,
      fat: 2,
      extra: [
        { label: 'Balıq yağı konsentratı', value: '2000 mq' },
        { label: 'EPA (eikozapentaen turşusu)', value: '360 mq' },
        { label: 'DHA (dokozaheksaen turşusu)', value: '240 mq' },
      ],
    },
  },
  // Источник: iHerb, KGD-00897. Цена — с iHerb (временно; у вкусов 41,75–41,90 ₼, взята максимальная).
  // Вес у вкусов разный: 260–270 г.
  {
    slug: 'kaged-pre-workout-sport',
    name: 'Pre-Workout Sport',
    brand: 'Kaged',
    category: 'preworkout',
    status: 'in-stock',
    price: 41.9,
    weight: '260–270 q',
    servings: 20,
    image: '/images/products/9999.avif',
    variants: {
      label: 'dad',
      values: ['Manqo-laym', 'Göy moruq', 'Meyvə punçu', 'Buzlu üzüm', 'Qarpız'],
    },
    short: 'Təbii dadlı məşqöncəsi: L-sitrullin, beta-alanin, taurin və 188 mq orqanik kofein.',
    note: [
      'İstənilən məşq üçün — zal, kardio, komanda idmanı. L-sitrullin, beta-alanin və betain məşq gücünü və pampı, taurin, kokos suyu və elektrolitlər hidratasiyanı, kofein və L-tirozin enerji və diqqəti dəstəkləyir.',
      'Kofein yaşıl qəhvə dənələrindən alınan orqanik kofeindir. Süni rəng və dad yoxdur. Hər partiya Informed Sport tərəfindən qadağan olunmuş maddələrə görə yoxlanılır. Vegan, qlütensiz, GMO-suz.',
      'Məşqdən 20–30 dəqiqə əvvəl 1 ölçü qaşığını 240–350 ml soyuq suda qarışdırın. Gündə 2 ölçü qaşığından çox qəbul etməyin. Bir porsiyada 188 mq kofein var — təxminən 1,5 fincan qəhvə qədər, başqa kofeinli məhsullarla birlikdə qəbul etməyin. 18 yaşdan kiçiklər, hamiləlik və əmizdirmə dövründə əvvəlcə həkimlə məsləhətləşin. Tərkibində kokos var.',
    ],
    perServing: {
      size: '1 ölçü qaşığı (13,4 q)',
      calories: 15,
      carbs: 1,
      extra: [
        { label: 'L-sitrullin', value: '3,5 q' },
        { label: 'Taurin', value: '2 q' },
        { label: 'Beta-alanin', value: '1,6 q' },
        { label: 'Betain', value: '1,25 q' },
        { label: 'Kokos suyu tozu', value: '500 mq' },
        { label: 'L-tirozin', value: '500 mq' },
        { label: 'Kofein (orqanik)', value: '188 mq' },
      ],
    },
  },
  // Источник: iHerb, NCS-57328. Цена — с iHerb для ванили 2,27 кг (временно, обсудить с другом).
  // Цены других вкусов на странице не видны (молочный шоколад 2,27 кг — 184,64 ₼).
  {
    slug: 'nutricost-whey-concentrate',
    name: 'Whey Protein Concentrate',
    brand: 'Nutricost',
    category: 'protein',
    status: 'in-stock',
    price: 187.56,
    weight: '2,27 kq',
    servings: 63,
    image: '/images/products/101010.avif',
    // ФЕЙК для портфолио — перед запуском заменить реальными числами или удалить
    sold: 520,
    reviews: 203,
    rating: 4.8,
    variants: {
      label: 'dad',
      values: ['Vanilli', 'Südlü şokolad', 'Şokolad-fıstıq yağı', 'Çiyələkli milkşeyk', 'Dadsız'],
    },
    short: 'Zərdab zülalı konsentratı. Porsiyada 25 q zülal və cəmi 130 kkal.',
    note: [
      'Klassik zərdab zülalı konsentratı: hər porsiyada 25 q zülal, 3 q karbohidrat və 2 q yağ. Gündəlik zülal normasını tamamlamaq və məşqdən sonra bərpa üçün sadə seçim.',
      '1 ölçü qaşığı (36 q) 180–300 ml su, süd və ya istədiyiniz içki ilə qarışdırın. Topaqsız, asanlıqla qarışır.',
      'Təbii dadlandırıcılarla hazırlanıb. Üçüncü tərəf laboratoriyasında yoxlanılıb. Qlütensiz, GMO-suz. Tərkibində süd var.',
    ],
    perServing: {
      size: '1 ölçü qaşığı (36 q)',
      protein: 25,
      calories: 130,
      carbs: 3,
      fat: 2,
      extra: [{ label: 'Şəkər', value: '3 q' }],
    },
  },
  // Источник: iHerb, NCS-67943. Цена — с iHerb (временно, обсудить с другом).
  // В таблице — главные из 23 витаминов и минералов, полный список на этикетке.
  {
    slug: 'nutricost-multivitamin-men',
    name: 'Multivitamin For Men',
    brand: 'Nutricost',
    category: 'health',
    status: 'in-stock',
    price: 26.86,
    weight: '120 kapsul',
    servings: 60,
    image: '/images/products/111111.avif',
    short: 'Kişilər üçün 23 vitamin və mineral, əlavə olaraq maka və tribulus ekstraktı.',
    note: [
      'Kişilər üçün gündəlik multivitamin: A, C, D, E, K vitaminləri, B qrupu vitaminlərinin tam dəsti, sink, maqnezium, selen, xrom və digər minerallar — cəmi 23 vitamin və mineral.',
      'Əlavə olaraq bitki qarışığı var: orqanik maka kökü, epimedium, tribulus və şambalıla toxumu.',
      'Gündə 2 kapsul 240–350 ml su ilə qəbul edin. Qutu 60 günə çatır. 18 yaşdan yuxarı sağlam şəxslər üçündür. Dərman qəbul edirsinizsə və ya xəstəliyiniz varsa, əvvəlcə həkimlə məsləhətləşin. Üçüncü tərəf laboratoriyasında yoxlanılıb, GMO-suz.',
    ],
    perServing: {
      size: '2 kapsul',
      extra: [
        { label: 'C vitamini', value: '125 mq' },
        { label: 'D vitamini', value: '75 mkq' },
        { label: 'E vitamini', value: '20 mq' },
        { label: 'B6 vitamini', value: '20 mq' },
        { label: 'B12 vitamini', value: '60 mkq' },
        { label: 'Sink', value: '30 mq' },
        { label: 'Maqnezium', value: '75 mq' },
        { label: 'Selen', value: '100 mkq' },
        { label: 'Bitki qarışığı (maka, epimedium, tribulus, şambalıla)', value: '340 mq' },
      ],
    },
  },
  // Источник: iHerb, NutraBio Classic Whey 2,27 кг. Цена — с iHerb (временно, обсудить с другом).
  // На iHerb сейчас нет в наличии — статус «soon». Ice Cream Cookie Dream есть только в 907 г — не добавлен.
  // Описание и способ применения — с сайта производителя (nutrabio.com/products/classic-whey);
  // состав на порцию — с этикетки у ретейлеров (34,42 г: 130 ккал, 2 г жиров; у разных вкусов граммы мерной ложки чуть разные).
  {
    slug: 'nutrabio-classic-whey',
    name: 'Classic Whey Protein',
    brand: 'NutraBio',
    category: 'protein',
    status: 'soon',
    price: 187.91,
    weight: '2,27 kq',
    servings: 66,
    image: '/images/products/121212.avif',
    variants: { label: 'dad', values: ['Şokoladlı milkşeyk', 'Kremli vanil', 'Çiyələkli tort'] },
    short: 'Zərdab konsentratı WPC80: porsiyada 25 q zülal, təxminən 130 kkal, əlavə şəkər yoxdur.',
    note: [
      'Zərdab zülalı konsentratı (WPC80): hər porsiyada 25 q zülal, 3 q-dan az karbohidrat və təxminən 130 kkal, əlavə şəkər yoxdur. Tam amin turşusu profili — əzələ artımı, məşqdən sonra bərpa və gündəlik zülal normasını tamamlamaq üçün.',
      'Tərkibi tam açıq yazılıb: gizli qarışıq, doldurucu, maltodekstrin, dekstroza və süni rəng yoxdur, zülalın miqdarı ucuz amin turşuları hesabına artırılmır. Hər partiya üçüncü tərəf laboratoriyasında yoxlanılır. Qlütensiz, halal və koşer sertifikatlı.',
      'Məşqdən sonra, yeməklər arasında və ya zülal çatmayanda: 1 ölçü qaşığını 180 ml su və ya istədiyiniz içki ilə şeykerdə və ya blenderdə 25–30 saniyə qarışdırın. Yağsız südlə daha qatı və kremli olur. Tərkibində süd (laktoza) var.',
    ],
    perServing: {
      size: '1 ölçü qaşığı (34 q)',
      protein: 25,
      calories: 130,
      fat: 2,
      extra: [
        { label: 'Karbohidrat', value: '3 q-dan az' },
        { label: 'Əlavə şəkər', value: '0 q' },
      ],
    },
  },
  // Источник: iHerb, NOW Sports Amino Complete 360 капсул. Цена — с iHerb (временно, обсудить с другом).
  // На iHerb сейчас нет в наличии (ожидается 20 декабря) — статус «soon». Есть ещё 120 капсул за 24,39 ₼ — не добавлено.
  // Состав, описание и предупреждения — с сайта производителя (nowfoods.com, Amino Complete Capsules).
  // BCAA = лейцин 205 + изолейцин 115 + валин 141 = 461 мг (типичный профиль, по данным NOW).
  {
    slug: 'now-amino-complete',
    name: 'Amino Complete',
    brand: 'NOW Foods',
    category: 'amino',
    status: 'soon',
    price: 58.67,
    weight: '360 kapsul',
    servings: 90,
    image: '/images/products/131313.avif',
    short: 'Amin turşuları kompleksi kapsulda. Porsiya — 4 kapsul, qutu 90 porsiya.',
    note: [
      'Zülal və sərbəst amin turşularının qarışığı: bir məhsulda 20 amin turşusu. Mənbələri — zərdab izolyatı, soya izolyatı və kazein, üstəlik L-qlutamin, L-arginin və L-ornitin. Amin turşuları əzələ toxumasının bərpası və inkişafı üçün lazımdır.',
      'Əlavə olaraq B6 vitamini — amin turşularının mübadiləsində iştirak edir. Bu protein əvəzi deyil: porsiyada cəmi 2 q zülal var, məşq və qidalanmaya əlavədir. Halal, koşer, qlütensiz.',
      'Gündə 4 kapsul, mümkünsə şirə ilə. Tərkibində süd və soya var. Yalnız böyüklər üçün; hamiləlik, əmizdirmə dövründə, dərman qəbul edirsinizsə və ya xəstəliyiniz varsa, əvvəlcə həkimlə məsləhətləşin.',
    ],
    perServing: {
      size: '4 kapsul',
      protein: 2,
      calories: 10,
      extra: [
        { label: 'Amin turşuları qarışığı', value: '2,8 q' },
        { label: 'BCAA (leysin, izoleysin, valin)', value: '461 mq' },
        { label: 'B6 vitamini', value: '13 mq' },
      ],
    },
  },
  // Источник: iHerb, UNN-03108. Цена — с iHerb (временно; шоколад 164,11 ₼, ваниль и Cookies & Cream 165,48 ₼ — взята максимальная).
  {
    slug: 'animal-isolate-loaded-whey',
    name: 'Isolate Loaded Whey Protein',
    brand: 'Animal',
    category: 'protein',
    status: 'in-stock',
    price: 165.48,
    weight: '1,81 kq',
    servings: 53,
    image: '/images/products/141414.avif',
    variants: { label: 'dad', values: ['Şokolad', 'Vanil', 'Peçenye və krem', 'Şirli darçınlı bulka'] },
    short: 'Zərdab izolyatı və konsentratı, porsiyada 25 q zülal. Əlavə şəkər yoxdur.',
    note: [
      'Zərdab zülalı izolyatı və konsentratının qarışığı: hər porsiyada 25 q zülal və 5,6 q BCAA, əlavə şəkər yoxdur. Tez həzm olunur və mənimsənilir — məşqdən sonra əzələlərin bərpası və böyüməsi üçün.',
      'Tərkibindəki həzm fermentləri (papain və bromelain) yüngül həzmə kömək edir. Süni rəng yoxdur, halal sertifikatlıdır.',
      '1 ölçü qaşığı (34 q) 120–180 ml yağsız süd və ya istədiyiniz içki ilə qarışdırın, şeykerdə daha yaxşı qarışır. Məşq günlərində məşqdən sonra 2 və daha çox porsiya qəbul etmək olar. Tərkibində süd və soya var. 18 yaşdan kiçiklər üçün deyil.',
    ],
    perServing: {
      size: '1 ölçü qaşığı (34 q)',
      protein: 25,
      calories: 125,
      carbs: 3,
      fat: 1.5,
      extra: [
        { label: 'BCAA (təbii)', value: '5,6 q' },
        { label: 'Lif', value: '1 q' },
        { label: 'Şəkər', value: '1 q' },
      ],
    },
  },
  // Источник: iHerb, EHL-93779. Цена — с iHerb (временно; клубника 87,67 ₼, шоколад 88,61 ₼ — взята максимальная).
  // Вес у вкусов разный: 825–925 г. Порций 25 (у клубники).
  {
    slug: 'ehplabs-oxywhey',
    name: 'OxyWhey Daily Lean Whey Protein',
    brand: 'EHPlabs',
    category: 'protein',
    status: 'in-stock',
    price: 88.61,
    weight: '825–925 q',
    servings: 25,
    image: '/images/products/151515.avif',
    variants: {
      label: 'dad',
      values: ['Şokolad', 'Şokolad-karamel', 'Çiyələkli milkşeyk', 'Vanilli dondurma'],
    },
    short: 'Yüngül zərdab zülalı: 25 q zülal, 3 q karbohidrat, probiotik və həzm fermentləri.',
    note: [
      'Zərdab izolyatı və konsentratı, GMO-suz: hər porsiyada 25 q zülal, cəmi 120 kkal və 3 q karbohidrat, əlavə şəkər yoxdur. Arıq əzələ kütləsi və çəkiyə nəzarət üçün gündəlik zülal.',
      'Tərkibində probiotik (Lactobacillus rhamnosus GG, 1 milyard KƏV) bağırsaq sağlamlığı üçün, ProHydrolase® fermenti və laktaza isə yüngül həzm üçün — köp və qaz yaratmır. Süni dad və rəng yoxdur, qlütensizdir.',
      '1 ölçü qaşığını 240 ml soyuq su və ya südlə şeykerdə qarışdırın. Ən yaxşısı səhər (kardiodan sonra) və ya günortadan sonra. Tərkibində süd var. Uşaqlar, hamilə və əmizdirən qadınlar üçün deyil.',
    ],
    perServing: {
      size: '1 ölçü qaşığı (33 q)',
      protein: 25,
      calories: 120,
      carbs: 3,
      fat: 1,
      extra: [
        { label: 'BCAA (təbii)', value: '5,75 q' },
        { label: 'Şəkər', value: '1 q' },
        { label: 'Probiotik L. rhamnosus GG', value: '1 mlrd KƏV' },
      ],
    },
  },
  // Источник: iHerb, GSN-07000. Цена — с iHerb (временно, обсудить с другом).
  {
    slug: 'gaspari-aminomax-8000',
    name: 'AminoMax 8000',
    brand: 'Gaspari Nutrition',
    category: 'amino',
    status: 'in-stock',
    price: 71.19,
    weight: '325 tablet',
    servings: 82,
    image: '/images/products/161616.avif',
    short: 'Amin turşuları tabletdə: porsiyada 8 q, kreatin, taurin və BCAA ilə.',
    note: [
      'Hər porsiyada (4 tablet) 8 q-dan çox amin turşusu qarışığı: zərdab zülalı konsentratı və hidrolizatı, misellar kazein, qlutamin, BCAA (leysin, izoleysin, valin), əlavə olaraq kreatin monohidrat və taurin. Qabaqcıl idmançılar və bodibildinq üçün.',
      'Əzələ kütləsini, gücü və dözümlülüyü dəstəkləyir, ağır məşqlərdə əzələnin parçalanmasının qarşısını almağa kömək edir.',
      'Məşqdən əvvəl 4 tablet, məşqdən sonra daha 4 tablet. Tabletlər iridir — bol su ilə qəbul edin. Tərkibində süd və soya var. Hamiləlik, əmizdirmə dövründə və 18 yaşdan kiçiklər əvvəlcə həkimlə məsləhətləşin.',
    ],
    perServing: {
      size: '4 tablet',
      extra: [{ label: 'AminoMax 8000 qarışığı (zərdab, kreatin, taurin, kazein, qlutamin, BCAA)', value: '8276 mq' }],
    },
  },
  // Источник: iHerb, NCS-57090. Цена — с iHerb (временно; пунш 58,34 ₼, голубая малина 58,16 ₼ — взята максимальная).
  // Есть ещё 300 г за 37,78 ₼ и 1,2 кг (без вкуса) — не добавлены.
  {
    slug: 'nutricost-citrulline-malate',
    name: 'L-Citrulline Malate 2:1',
    brand: 'Nutricost',
    category: 'preworkout',
    status: 'in-stock',
    price: 58.34,
    weight: '600 q',
    servings: 150,
    image: '/images/products/171717.avif',
    variants: { label: 'dad', values: ['Meyvə punçu', 'Göy moruq', 'Çiyələk-kivi', 'Dadsız'] },
    short: 'L-sitrullin malat 2:1, porsiyada 3 q. Pamp və dözümlülük üçün, 150 porsiya.',
    note: [
      'L-sitrullin malat 2:1 — məşq zamanı dözümlülüyü və əzələ performansını dəstəkləyir. Azot oksidinin təbii əmələ gəlməsinə kömək edərək qan dövranını və əzələlərə oksigen çatdırılmasını yaxşılaşdırır.',
      'Gündə 1 ölçü qaşığı (4 q) 180–300 ml su ilə qarışdırın. Qutu 150 porsiyaya çatır.',
      'Təbii dadlandırıcılarla hazırlanıb. Vegetarian, qlütensiz, GMO-suz, üçüncü tərəf laboratoriyasında yoxlanılıb. 18 yaşdan yuxarı sağlam şəxslər üçündür; hamiləlik, əmizdirmə dövründə, dərman qəbul edirsinizsə və ya xəstəliyiniz varsa, əvvəlcə həkimlə məsləhətləşin.',
    ],
    perServing: {
      size: '1 ölçü qaşığı (4 q)',
      extra: [{ label: 'L-sitrullin malat (2:1)', value: '3 q' }],
    },
  },
  // Источник: iHerb, MME-00275. Цена — с iHerb (временно, обсудить с другом).
  {
    slug: 'musclemeds-carnivor-beef-aminos',
    name: 'Carnivor Beef Aminos',
    brand: 'MuscleMeds',
    category: 'amino',
    status: 'in-stock',
    price: 48.41,
    weight: '300 tablet',
    servings: 100,
    image: '/images/products/181818.avif',
    short: 'Mal əti zülalından amin turşuları tabletdə, kreatin və BCAA ilə. Yağsız, xolesterolsuz.',
    note: [
      'Mal əti zülalı izolyatı, mal albumini və mal qaraciyərindən hazırlanmış konsentratlaşdırılmış amin turşuları. Əvəzolunmaz amin turşularının tam spektri, xüsusilə yüksək BCAA miqdarı.',
      'Əlavə olaraq kreatin monohidrat — əzələ həcmi və gücü üçün, BCAA keto turşuları (AKG, OKG, KIC) isə amin turşularının daha səmərəli istifadəsi üçün. Yağ və xolesterol yoxdur.',
      'Gündə 2 dəfə 3 tablet qəbul edin. Bu qaydada qutu 50 günə çatır.',
    ],
    perServing: {
      size: '3 tablet',
      protein: 3,
      calories: 15,
    },
  },
  // Источник: iHerb, FOA-01477. Цена — с iHerb (временно, обсудить с другом).
  {
    slug: 'force-factor-test-x180-boost',
    name: 'Test X180 Boost',
    brand: 'Force Factor',
    category: 'men',
    status: 'in-stock',
    price: 39.82,
    weight: '120 tablet',
    servings: 30,
    image: '/images/products/191919.avif',
    short: 'Kişilər üçün testosteron və enerji dəstəyi: D-aspartik turşusu, bitki ekstraktları, kofein.',
    note: [
      'Kişilər üçün kompleks: hər porsiyada 3120 mq D-aspartik turşusu, şambalıla, tribulus, epimedium, qara maka, kordiseps, gicitkən kökü və DIM-dən ibarət bitki qarışığı. Testosteron səviyyəsini və məşq performansını dəstəkləməyə kömək edir.',
      'Əlavə olaraq sink, maqnezium, bor, D, B6 və B12 vitaminləri, həmçinin gün boyu enerji üçün yavaş ayrılan kofein. Şəkər, süni rəng, dad və şirinləşdirici yoxdur.',
      'Gündə 1 dəfə 4 tablet səhər yeməyi və ya nahar ilə. Porsiyada təxminən 1,5 fincan qəhvə qədər kofein var — başqa kofeinli məhsulları azaldın. Yalnız böyüklər üçündür; dərman qəbul edirsinizsə və ya xəstəliyiniz varsa, əvvəlcə həkimlə məsləhətləşin. Tərkibində soya var.',
    ],
    perServing: {
      size: '4 tablet',
      extra: [
        { label: 'D-aspartik turşusu', value: '3120 mq' },
        { label: 'Bitki qarışığı (şambalıla, tribulus, maka və s.)', value: '760 mq' },
        { label: 'Kofein qarışığı', value: '150 mq' },
        { label: 'D vitamini', value: '84 mkq' },
        { label: 'Sink', value: '11 mq' },
        { label: 'B12 vitamini', value: '10 mkq' },
      ],
    },
  },
  // Источник: iHerb, NAU-62801. Цена — с iHerb (временно, обсудить с другом).
  // Есть ещё 60 капсул (47,93 ₼) и 240 капсул (120,46 ₼) — не добавлены.
  {
    slug: 'naturelo-one-daily-men',
    name: 'One Daily Multivitamin For Men',
    brand: 'NATURELO',
    category: 'health',
    status: 'in-stock',
    price: 74.07,
    weight: '120 kapsul',
    servings: 120,
    image: '/images/products/202020.avif',
    short: 'Kişilər üçün bitki mənşəli multivitamin: gündə 1 kapsul, 23 vitamin və mineral.',
    note: [
      'Gündə cəmi 1 kapsulda 23 vacib vitamin və mineral, əlavə olaraq orqanik meyvə-tərəvəz qarışığı (qaragilə, yerkökü, kələm, nar, moruq, ispanaq). Enerji, immunitet və əzələ funksiyasını dəstəkləyir.',
      'Bitki mənşəli və aktiv formalar: likendən D3, günəbaxandan E vitamini, dəniz yosunundan kalsium və maqnezium, metilkobalamin (B12), P-5-P (B6), metilfolat, xelat formasında sink və selen — daha yaxşı mənimsənilir.',
      'Böyüklər gündə 1 kapsul yeməklə və bir stəkan su ilə qəbul etsin. Qutu 4 aya çatır. Vegan, qlütensiz, soyasız, süd məhsulu yoxdur, rəng, konservant və dadlandırıcı əlavə olunmayıb.',
    ],
    perServing: {
      size: '1 kapsul',
      extra: [
        { label: 'A vitamini (beta-karotin)', value: '1000 mkq' },
        { label: 'C vitamini', value: '100 mq' },
        { label: 'D3 vitamini', value: '22 mkq' },
        { label: 'E vitamini', value: '15 mq' },
        { label: 'K2 vitamini (MK-7)', value: '45 mkq' },
        { label: 'Maqnezium', value: '50 mq' },
        { label: 'Sink', value: '10 mq' },
        { label: 'Selen', value: '50 mkq' },
        { label: 'Orqanik meyvə-tərəvəz qarışığı', value: '60 mq' },
      ],
    },
  },
  // Источник: iHerb, MII-02334. Цена — обычная с iHerb (там сейчас скидка −15%: 36,74 ₼).
  {
    slug: 'micro-ingredients-triple-magnesium',
    name: 'Triple Magnesium Complex',
    brand: 'Micro Ingredients',
    category: 'health',
    status: 'in-stock',
    price: 43.22,
    weight: '300 kapsul',
    servings: 100,
    image: '/images/products/212121.avif',
    short: 'Maqneziumun üç forması — qlisinat, malat, taurat — və C vitamini. Porsiyada 400 mq.',
    note: [
      'Maqneziumun üç aktiv forması bir kapsulda: qlisinat, malat və taurat, əlavə olaraq antioksidant dəstək üçün yağda həll olan C vitamini. Əzələ funksiyasını, sinir sisteminin sağlamlığını və sabit enerji səviyyəsini dəstəkləyir.',
      'Doldurucusuz formula — kapsulda yalnız aktiv maddələr. Üçüncü tərəf laboratoriyasında təmizlik və güc baxımından yoxlanılıb, GMO-suz.',
      'Böyüklər gündə 3 kapsul, mümkünsə yeməklə qəbul etsin. Qutu 100 günə çatır. Kapsul jelatindəndir. Qlütensiz, soyasız, süd məhsulu yoxdur. 18 yaşdan kiçiklər üçün deyil.',
    ],
    perServing: {
      size: '3 kapsul',
      extra: [
        { label: 'Maqnezium (qlisinat, malat, taurat)', value: '400 mq' },
        { label: 'C vitamini (askorbil palmitat)', value: '120 mq' },
      ],
    },
  },
  // Источник: iHerb, SOL-03725. Цена — с iHerb (временно, обсудить с другом).
  {
    slug: 'solgar-zinc-picolinate',
    name: 'Zinc Picolinate 22 mq',
    brand: 'Solgar',
    category: 'health',
    status: 'in-stock',
    price: 18.33,
    weight: '100 tablet',
    servings: 100,
    image: '/images/products/222222.avif',
    short: 'Sink pikolinat, 22 mq. Gündə 1 kiçik tablet, qutu 100 günə çatır.',
    note: [
      'Sink pikolinat formasında — yaxşı mənimsənilən sink. Dərinin sağlamlığını, normal dad və görmə qabiliyyətini, həmçinin immun sistemini dəstəkləyir, antioksidant təsir göstərir.',
      'Böyüklər gündə 1 tablet, mümkünsə yeməklə qəbul etsin. Hamiləlik, əmizdirmə dövründə, dərman qəbul edirsinizsə və ya xəstəliyiniz varsa, əvvəlcə həkimlə məsləhətləşin.',
      'Vegan, koşer. Qlüten, buğda, süd, soya, maya, şəkər və natrium yoxdur; süni dad, şirinləşdirici və rəng əlavə olunmayıb. GMO-suz.',
    ],
    perServing: {
      size: '1 tablet',
      extra: [{ label: 'Sink (pikolinat)', value: '22 mq' }],
    },
  },
  // Источник: iHerb, OPN-05223. Цена — с iHerb (временно, обсудить с другом).
  // Есть ещё 150 таблеток (91,79 ₼) и 240 таблеток (144,78 ₼) — не добавлены.
  {
    slug: 'on-opti-men',
    name: 'Opti-Men Multivitamin',
    brand: 'Optimum Nutrition',
    category: 'health',
    status: 'in-stock',
    price: 60.2,
    weight: '90 tablet',
    servings: 30,
    image: '/images/products/232323.avif',
    short: 'Aktiv kişilər üçün multivitamin: 75-dən çox komponent, amin turşuları ilə.',
    note: [
      'Aktiv kişilər üçün 4 qarışıqda 75-dən çox aktiv komponent: antioksidant A, C, E vitaminləri, B qrupu vitaminləri, vacib minerallar, sərbəst amin turşuları (1 q) və bitki ekstraktları.',
      'Hüceyrə enerjisini və maddələr mübadiləsini, əzələ sağlamlığını və immuniteti dəstəkləyir. B vitaminləri qida maddələrinin parçalanması və daşınmasında iştirak edir.',
      'Gündə 3 tablet yeməklə qəbul edin, gündə 1 porsiyadan çox olmasın. Qutu 30 günə çatır. Sağlam böyüklər üçündür; dərman qəbul edirsinizsə və ya xəstəliyiniz varsa, əvvəlcə həkimlə məsləhətləşin.',
    ],
    perServing: {
      size: '3 tablet',
      extra: [
        { label: 'C vitamini', value: '300 mq' },
        { label: 'D vitamini', value: '37,5 mkq' },
        { label: 'E vitamini', value: '134 mq' },
        { label: 'B6 vitamini', value: '18 mq' },
        { label: 'B12 vitamini', value: '27 mkq' },
        { label: 'Sink', value: '15 mq' },
        { label: 'Maqnezium', value: '80 mq' },
        { label: 'Selen', value: '200 mkq' },
        { label: 'Amin turşuları qarışığı', value: '1 q' },
      ],
    },
  },
  // Источник: iHerb, GSN-03054. Цена — с iHerb (временно, обсудить с другом).
  {
    slug: 'gaspari-viradex-xt',
    name: 'Viradex XT Test Booster',
    brand: 'Gaspari Nutrition',
    category: 'men',
    status: 'in-stock',
    price: 73.24,
    weight: '90 kapsul',
    servings: 30,
    image: '/images/products/242424.avif',
    short: 'Kişilər üçün testosteron dəstəyi və estrogen balansı: tribulus, şambalıla, maka, DIM.',
    note: [
      'İki qarışıqdan ibarət kompleks. Testosteron qarışığı (1200 mq): tribulus, şambalıla, maka kökü, yulaf (Avena sativa) və Eurycoma longifolia ekstraktları. Estrogen balansı qarışığı (850 mq): kalsium D-qlükarat, DIM, indol-3-karbinol, gicitkən ekstraktı və xrizin.',
      'Arıq əzələ kütləsinin artmasını və yağ yandırmanı dəstəkləməyə, estrogenlə bağlı yan təsirləri azaltmağa kömək edir. Əlavə olaraq selen və bor.',
      'Gündə 3 dəfə 1 kapsul qəbul edin. Qutu 30 günə çatır. Kapsul jelatindəndir. Süni rəng, dad, şirinləşdirici və konservant yoxdur; süd, laktoza, soya, qlüten yoxdur. Dərman qəbul edirsinizsə və ya xəstəliyiniz varsa, əvvəlcə həkimlə məsləhətləşin.',
    ],
    perServing: {
      size: '3 kapsul',
      extra: [
        { label: 'Testosteron qarışığı (tribulus, şambalıla, maka və s.)', value: '1200 mq' },
        { label: 'Estrogen balansı qarışığı (DIM, I3C və s.)', value: '850 mq' },
        { label: 'Selen', value: '210 mkq' },
        { label: 'Bor', value: '2 mq' },
      ],
    },
  },
  // Источник: iHerb, CGN-01202. Цена — с iHerb (временно, обсудить с другом).
  // Только тёмный шоколад: состав ниже — именно для него. Very Vanilla (907 г) — отдельная позиция с другой этикеткой,
  // Unflavored — только 454 г. Есть ещё 454 г (48,37 ₼) и 2,27 кг (181,38 ₼) — не добавлены.
  {
    slug: 'cgn-whey-protein-isolate',
    name: 'Sport Whey Protein Isolate, Dark Chocolate',
    brand: 'California Gold Nutrition',
    category: 'protein',
    status: 'in-stock',
    price: 86.37,
    weight: '907 q',
    servings: 23,
    image: '/images/products/252525.avif',
    short: 'Zərdab izolyatı, tünd şokolad dadı. Porsiyada 27 q zülal, az laktoza.',
    note: [
      'Zərdab zülalı izolyatı: hər porsiyada 27 q zülal, 6,1 q BCAA və 4,6 q qlutamin turşusu (təbii). İzolyat az laktozalıdır. Sağlam qidalanma və məşqlə birlikdə əzələ artımını dəstəkləyir.',
      'Dad kakao tozu ilə verilir, təbii dadlandırıcılar və steviya ilə hazırlanıb, süni rəng, dad və şirinləşdirici yoxdur. rbST verilməmiş inəklərin südündən. Qlütensiz, üçüncü tərəf laboratoriyasında yoxlanılıb.',
      'Gündə 1 azca dolu ölçü qaşığı (40 q) 180–350 ml soyuq su və ya istədiyiniz içki ilə. Əvvəlcə maye, sonra toz tökün — şeykerdə və ya blenderdə daha yaxşı qarışır. Tərkibində süd var.',
    ],
    perServing: {
      size: '1 ölçü qaşığı (40 q)',
      protein: 27,
      calories: 150,
      carbs: 8,
      fat: 0.5,
      extra: [
        { label: 'BCAA (təbii)', value: '6,1 q' },
        { label: 'Lif', value: '1 q' },
        { label: 'Şəkər', value: '6 q' },
      ],
    },
  },
  // Источник: iHerb, OPN-02886. Цена — с iHerb (временно; банан и клубника 169,76 ₼, шоколад 169,39 ₼ — взята максимальная).
  {
    slug: 'on-serious-mass',
    name: 'Serious Mass',
    brand: 'Optimum Nutrition',
    category: 'gainer',
    status: 'in-stock',
    price: 169.76,
    weight: '2,72 kq',
    servings: 8,
    image: '/images/products/262626.avif',
    // ФЕЙК для портфолио — перед запуском заменить реальными числами или удалить
    sold: 410,
    reviews: 156,
    rating: 4.9,
    variants: {
      label: 'dad',
      values: ['Banan', 'Şokolad', 'Şokolad-fıstıq yağı', 'Çiyələk', 'Vanil'],
    },
    short: 'Çəki və kütlə yığmaq üçün geyner: porsiyada 1250 kkal, 50 q zülal, 5 q kreatin.',
    note: [
      'Çəki və əzələ kütləsi yığmaq üçün yüksək kalorili geyner. Tam porsiyada 1250 kkal, 50 q zülal və 252 q karbohidrat — ağır məşqlər üçün enerji və qlikogen ehtiyatının bərpası. Əlavə olaraq 5 q kreatin monohidrat, 11 q BCAA və 19 vitamin və mineral.',
      'Tam porsiya — 2 dolu ölçü qaşığı (340 q) 700 ml soyuq su, süd və ya başqa içki ilə, blenderdə 30–45 saniyə qarışdırın. Qutu 8 tam porsiyaya çatır. İlk həftə yarım porsiya ilə başlayıb sonra tam porsiyaya keçmək tövsiyə olunur.',
      'Ən yaxşı nəticə üçün müntəzəm güc məşqləri ilə birlikdə qəbul edin. Hər partiya Informed Choice tərəfindən qadağan olunmuş maddələrə görə yoxlanılır. Tərkibində süd və soya var. 18 yaşdan kiçiklər, hamilə və əmizdirən qadınlar üçün deyil.',
    ],
    perServing: {
      size: '2 dolu ölçü qaşığı (340 q)',
      protein: 50,
      calories: 1250,
      carbs: 252,
      fat: 5,
      extra: [
        { label: 'Kreatin monohidrat', value: '5 q' },
        { label: 'BCAA (təbii)', value: '11 q' },
        { label: 'Şəkər', value: '31 q' },
      ],
    },
  },
  // Источник: iHerb, AMX-23011. Цена — с iHerb (временно, обсудить с другом).
  {
    slug: 'allmax-fadogia-agrestis',
    name: 'Fadogia Agrestis 325 mq',
    brand: 'ALLMAX',
    category: 'men',
    status: 'in-stock',
    price: 30.4,
    weight: '120 kapsul',
    servings: 120,
    image: '/images/products/272727.avif',
    short: 'Fadogia agrestis ekstraktı 10:1, 325 mq. Təbii testosteron və güc dəstəyi.',
    note: [
      'Hər kapsulda 325 mq konsentratlaşdırılmış (10:1) Fadogia agrestis ekstraktı. Təbii testosteron istehsalını, güc və fiziki performansı dəstəkləyir; güc məşqləri ilə birlikdə arıq əzələ kütləsinin artmasına kömək edir.',
      'Gündə 1–2 kapsul qəbul edin. Hər partiya laboratoriyada yoxlanılır. Vegan kapsul, qlütensiz.',
      'Hamiləlik, əmizdirmə dövründə və reseptli dərman qəbul edirsinizsə istifadə etməyin. 18 yaşdan kiçiklər üçün deyil.',
    ],
    perServing: {
      size: '1 kapsul',
      extra: [{ label: 'Fadogia agrestis ekstraktı (10:1)', value: '325 mq' }],
    },
  },
  // Источник: iHerb, NOW-02152. Цена — с iHerb (временно, обсудить с другом).
  // Есть ещё 544 г за 46,16 ₼ — не добавлено.
  {
    slug: 'now-soy-protein-isolate',
    name: 'Sports Soy Protein Isolate',
    brand: 'NOW Foods',
    category: 'protein',
    status: 'in-stock',
    price: 71.95,
    weight: '907 q',
    servings: 38,
    image: '/images/products/282828.avif',
    short: 'Soya zülalı izolyatı, dadsız. Porsiyada 20 q zülal, 0 q karbohidrat. Vegan.',
    note: [
      'Bitki mənşəli tam zülal — əla amin turşusu profili ilə soya zülalı izolyatı. Tərkibində yalnız soya izolyatı var: dadsız, şəkərsiz, karbohidratsız, süni şirinləşdirici yoxdur.',
      'Dadsız olduğu üçün istənilən içkiyə, smuziyə və ya yeməyə qatmaq rahatdır — dadı özünüz seçirsiniz. Vegan və süd məhsulu qəbul etməyənlər üçün yaxşı seçimdir. Informed Sport tərəfindən qadağan olunmuş maddələrə görə yoxlanılır.',
      'Gündə 1/3 stəkan (24 q) 240 ml su, süd və ya istədiyiniz içkiyə qatıb qarışdırın. Vegan, koşer, GMO-suz. Tərkibində soya var; süd, qlüten, yumurta yoxdur.',
    ],
    perServing: {
      size: '1/3 stəkan (24 q)',
      protein: 20,
      calories: 90,
      carbs: 0,
      fat: 0.5,
      extra: [{ label: 'Dəmir', value: '3 mq' }],
    },
  },
  // Источник: iHerb, UNN-03023. Цена — с iHerb (временно, обсудить с другом).
  {
    slug: 'animal-stak',
    name: 'Animal Stak Hormone Booster',
    brand: 'Animal',
    category: 'men',
    status: 'in-stock',
    price: 99.88,
    weight: '21 paket',
    servings: 21,
    image: '/images/products/292929.avif',
    short: 'Hormon dəstəyi kompleksi gündəlik paketlərdə: 5 kompleks, 21 günlük kurs. Halal.',
    note: [
      'Hər paketdə 8 tablet və 5 kompleks: testosteron kompleksi (tribulus, Eurycoma longifolia, şambalıla, gicitkən, maka), böyümə hormonu dəstəyi (arginin, lizin, qlutamin, qlisin, ornitin), aromataza əleyhinə kompleks (resveratrol, DIM, kalsium D-qlükarat), hormon gücləndirici qarışıq (L-karnitin, aqmatin, kversetin, astaksantin) və bərpa kompleksi (aşvaqanda, astraqal, süd tikanı, alfa-lipoy turşusu, Q10).',
      'Təbii testosteron səviyyəsini, güc, dözümlülük və əzələ artımını, əzələ bərpasını və estrogen balansını dəstəkləyir. Əlavə olaraq D, B6 vitaminləri, maqnezium və sink.',
      '21 gün ardıcıl gündə 1 paket: məşq günlərində məşqdən 30–45 dəqiqə əvvəl, istirahət günlərində yatmazdan əvvəl. Kurs şəklində qəbul edin — 3 həftə qəbul, 1 həftə fasilə. 25 yaşdan yuxarılar üçün tövsiyə olunur; 18 yaşdan kiçiklər, hamilə və əmizdirən qadınlar üçün deyil. Kapsul mal jelatinindəndir, halal sertifikatlıdır. Peşəkar idmançılar istifadədən əvvəl öz federasiyası ilə məsləhətləşməlidir.',
    ],
    perServing: {
      size: '1 paket (8 tablet)',
      extra: [
        { label: 'Testosteron kompleksi', value: '1500 mq' },
        { label: 'Böyümə hormonu dəstəyi (amin turşuları)', value: '1500 mq' },
        { label: 'Hormon gücləndirici qarışıq', value: '500 mq' },
        { label: 'Bərpa kompleksi', value: '500 mq' },
        { label: 'Aromataza əleyhinə kompleks', value: '300 mq' },
        { label: 'Maqnezium', value: '425 mq' },
        { label: 'Sink', value: '25 mq' },
        { label: 'D vitamini', value: '25 mkq' },
      ],
    },
  },
  // Источник: iHerb, MSC-60311. Цена — с iHerb (временно, обсудить с другом).
  // На этикетке «caplets» (таблетки продолговатой формы в оболочке) — на сайте просто «tablet».
  {
    slug: 'sixstar-testosterone-booster',
    name: 'Six Star Testosterone Booster',
    brand: 'Six Star',
    category: 'men',
    status: 'in-stock',
    price: 24.25,
    weight: '60 tablet',
    servings: 30,
    image: '/images/products/303030.avif',
    short: 'Bor və rodiola ilə testosteron dəstəyi. Sadə tərkib, əlverişli qiymət.',
    note: [
      'İki əsas komponent: bor sitratı (5 mq bor) — normal hədd daxilində sərbəst testosteronu dəstəkləyir; rodiola (385 mq) və ginkqo ekstraktları ilə anti-katabolik kompleks — ağır məşqdən sonra testosteron/kortizol nisbətini qorumağa və yorğunluğa qarşı kömək edir. Kortizol stress hormonudur, əzələ toxumasını parçalaya bilər.',
      'Gündə 2 dəfə 1 porsiya (2 tablet) bir stəkan su ilə. Sutkada 4 tabletdən çox qəbul etməyin. Qutu 30 porsiyadır.',
      'Yalnız böyüklər üçün; hamilə və əmizdirən qadınlar üçün deyil. Xroniki xəstəliyiniz varsa, əvvəlcə həkimlə məsləhətləşin. Aşağı testosteronun və ya cinsi pozğunluqların müalicəsi üçün nəzərdə tutulmayıb.',
    ],
    perServing: {
      size: '2 tablet',
      extra: [
        { label: 'Rodiola ekstraktı', value: '385 mq' },
        { label: 'Bor sitratı (5 mq bor)', value: '100 mq' },
        { label: 'Ginkqo ekstraktı', value: '2,8 mq' },
        { label: 'Kalsium', value: '50 mq' },
      ],
    },
  },
  // Источник: iHerb, FOA-01034. Цена — с iHerb (временно, обсудить с другом).
  // Есть ещё 60 капсул за 45,08 ₼ — не добавлено. Обещания про «сексуальную силу» не взяты.
  {
    slug: 'force-factor-test-x180-alpha',
    name: 'Test X180 Alpha',
    brand: 'Force Factor',
    category: 'men',
    status: 'in-stock',
    price: 90.59,
    weight: '120 kapsul',
    servings: 60,
    image: '/images/products/313131.avif',
    short: 'Testofen və L-sitrullinlə testosteron dəstəyi: güc, dözümlülük, qan axını.',
    note: [
      'İki kompleks: testosteron matrisi (Testofen® — şambalıla ekstraktı, Agaricus göbələyi, gicitkən kökü, xrizin, DIM) və L-sitrullin, maka, damiana, muira puama qarışığı. Testofen güc məşqləri ilə birlikdə sərbəst testosteronu, gücü və dözümlülüyü dəstəkləyir; L-sitrullin azot oksidi istehsalını artırır — məşq zamanı əzələlərə qan axını yaxşılaşır.',
      'Əlavə olaraq B1, B2, B6, B12 vitaminləri, sink, selen, mis və manqan. Konservantsız, şəkərsiz, süni rəng, dad və şirinləşdirici yoxdur, jelatinsiz kapsul.',
      'Məşq günlərində: səhər yeməyi ilə 2 kapsul və məşqdən 30 dəqiqə əvvəl 2 kapsul. İstirahət günlərində: səhər yeməyi və şam yeməyi ilə 2 kapsul. Yalnız böyüklər üçün. Hamiləlik, əmizdirmə dövründə, xroniki xəstəlik və ya reseptli dərman qəbulu zamanı əvvəlcə həkimlə məsləhətləşin.',
    ],
    perServing: {
      size: '2 kapsul',
      extra: [
        { label: 'L-sitrullin, maka, damiana, muira puama', value: '860 mq' },
        { label: 'Testosteron matrisi (Testofen® və b.)', value: '350 mq' },
        { label: 'Sink', value: '8 mq' },
        { label: 'Selen', value: '50 mkq' },
        { label: 'B6 vitamini', value: '2 mq' },
        { label: 'B12 vitamini', value: '4 mkq' },
      ],
    },
  },
  // Источник: iHerb, AMX-22927. Цена — с iHerb (временно; ваниль 84,54 ₼, шоколад 84,34 ₼ — взята максимальная).
  // На упаковке «2000 kcal» — но по таблице 5 мерных ложек + 2 стакана обезжиренного молока = 1820 ккал; взято по таблице.
  {
    slug: 'allmax-allmass',
    name: 'AllMass Advanced Muscle Gainer',
    brand: 'ALLMAX',
    category: 'gainer',
    status: 'in-stock',
    price: 84.54,
    weight: '2,27 kq',
    servings: 24,
    image: '/images/products/323232.avif',
    // ФЕЙК для портфолио — перед запуском заменить реальными числами или удалить
    sold: 190,
    reviews: 64,
    rating: 4.7,
    variants: {
      label: 'dad',
      values: ['Vanil', 'Şokolad'],
    },
    short: 'Geyner: porsiyanı özünüz seçirsiniz — 1 qaşıqdan (360 kkal) 5 qaşığa qədər (1820 kkal).',
    note: [
      'Məşqdən sonra bərpa və kütlə yığmaq üçün geyner. Zülal qarışığı: zərdab konsentratı və izolyatı, süd zülalı konsentratı və izolyatı. Karbohidratlar — maltodekstrin və tam yulaf unu. Hər partiya laboratoriyada yoxlanılır.',
      'Porsiyanı məqsədə görə seçin: adi kütlə yığımı üçün 1 ölçü qaşığı 125 ml su və ya yağsız südlə; sürətli kütlə yığımı üçün 5 ölçü qaşığı 500 ml yağsız südlə — 1820 kkal və 80 q zülal. Məşqdən dərhal sonra, istirahət günlərində isə səhər oyanandan sonra qəbul edin. Qutu 1 qaşıqlıq 24 porsiyaya çatır.',
      'Sukraloza ilə şirinləşdirilib. Tərkibində süd, kokos, buğda (yulaf) və soya var. Yalnız böyüklər üçün. Hamiləlik, əmizdirmə dövründə, qaraciyər və ya böyrək problemi varsa, əvvəlcə həkimlə məsləhətləşin.',
    ],
    perServing: {
      size: '1 ölçü qaşığı (95 q)',
      protein: 12,
      calories: 360,
      carbs: 72,
      fat: 3,
      extra: [
        { label: 'Şəkər', value: '5 q' },
        { label: 'Lif', value: '1 q' },
        { label: 'Kalium', value: '150 mq' },
      ],
    },
  },
  // Источник: iHerb, DYZ-33129. Цена — с iHerb (временно; 141,19 ₼ — за ваниль, цены других вкусов на странице не было).
  {
    slug: 'dymatize-super-mass-gainer',
    name: 'Super Mass Gainer',
    brand: 'Dymatize',
    category: 'gainer',
    status: 'in-stock',
    price: 141.19,
    weight: '2,7 kq',
    servings: 8,
    image: '/images/products/333333.avif',
    // ФЕЙК для портфолио — перед запуском заменить реальными числами или удалить
    sold: 340,
    reviews: 128,
    rating: 4.9,
    variants: {
      label: 'dad',
      values: ['Vanil', 'Şokolad', 'Meyvəli (Fruity Pebbles)'],
    },
    short: 'Kütlə yığmaq üçün geyner: porsiyada 1280 kkal, 52 q zülal, 10,7 q BCAA.',
    note: [
      'Çəki və əzələ kütləsi yığmaq çətin olanlar üçün yüksək kalorili geyner. Porsiyada 1280 kkal, 52 q zülal və 245 q karbohidrat. Zülal qarışığı sürətli və yavaş həzm olunan zülallardan ibarətdir: zərdab konsentratı, izolyatı və hidrolizatı, süd zülalı izolyatı, mitselyar kazein.',
      'Əlavə olaraq 10,7 q BCAA (o cümlədən 5,1 q leysin), 1 q kreatin monohidrat, vitamin və minerallar. Informed Choice tərəfindən qadağan olunmuş maddələrə görə yoxlanılır. Qlütensiz.',
      'Tam porsiya — 333 q (təxminən 2,5 stəkan) 700–950 ml su və ya 950 ml tam yağlı südlə, blenderdə 30–45 saniyə qarışdırın. Südlə daha qatı olur və kalorisi 1870 kkal-a çatır. Şeykerdə yalnız yarım porsiya və ya daha az qarışdırın. Tərkibində süd və soya var. Hamiləlik və əmizdirmə dövründə istifadə etməyin.',
    ],
    perServing: {
      size: '333 q (su ilə)',
      protein: 52,
      calories: 1280,
      carbs: 245,
      fat: 10,
      extra: [
        { label: 'BCAA', value: '10,7 q' },
        { label: 'Leysin', value: '5,1 q' },
        { label: 'Kreatin monohidrat', value: '1 q' },
        { label: 'Şəkər', value: '23 q' },
      ],
    },
  },
]

/**
 * Хиты — в нужном порядке. Первый: большая карточка на компьютере и первый слайд на телефоне.
 * Хиты показываются на главной и подмешиваются в «похожие товары» на странице товара.
 */
const hitSlugs = [
  'dymatize-super-mass-gainer',
  'on-serious-mass',
  'allmax-allmass',
  'nutricost-whey-concentrate',
  'cgn-creatine-monohydrate',
  'jacked-factory-nitrosurge-shred',
  'bsn-syntha-6',
]

export const hits: Product[] = hitSlugs.map((slug) => products.find((p) => p.slug === slug)).filter((p) => p !== undefined)

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getCategoryLabel(id: string): string {
  return categories.find((c) => c.id === id)?.label ?? ''
}
