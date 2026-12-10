import type { StoreInfo } from './types'

export const store: StoreInfo = {
  name: 'ABCFORM',
  logoParts: ['ABC', 'FORM'],
  city: 'Bakı',
  tagline: 'Məqsədə uyğun idman qidası',
  description:
    'Protein, geyner, kreatin, məşqöncəsi və vitaminlər. Yalnız orijinal məhsul, məqsəd və büdcəyə görə seçməyə kömək edirik, sifariş WhatsApp-da.',
  // Адрес сайта — для превью ссылок и карты сайта. На Netlify подставляется сам; впишите, если собираете не там.
  siteUrl: '',
  whatsapp: '994773139363',
  phoneDisplay: '+994 77 313 93 63',
  hours: 'Saat 9:00-dan 22:00-dək cavab veririk',
  socials: [
    { label: 'Instagram', url: 'https://instagram.com/', handle: '@abcform.baku' },
    { label: 'WhatsApp', url: 'https://wa.me/994773139363', handle: '+994 77 313 93 63' },
  ],
}
