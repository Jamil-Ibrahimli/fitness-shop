import { store } from './store.ts'

/**
 * Заголовки и описания разделов. Одни и те же тексты берут и страницы (usePageMeta),
 * и скрипт сборки scripts/prerender.mjs — он кладёт их в HTML для Google и превью в мессенджерах.
 */
export const pageMeta = {
  catalog: {
    title: 'Kataloq',
    description:
      'Protein, geyner, kreatin, BCAA, məşqöncəsi, vitaminlər və kişi sağlamlığı üçün əlavələr. Qiymətlər manatla, sifariş WhatsApp-da.',
  },
  guides: {
    title: 'Bələdçilər',
    description:
      'Qidalanma və idman qidası haqqında qısa bələdçilər: aclıqsız arıqlamaq, nə qədər zülal lazımdır, protein, geyner, kreatin.',
  },
  calculator: {
    title: 'Kalori və zülal kalkulyatoru',
    description:
      'Mifflin–San Jeor düsturu ilə kalori normanızı və arıqlamaq, çəkini saxlamaq və ya çəki yığmaq üçün zülal normanızı hesablayın.',
  },
  faq: {
    title: 'Tez-tez verilən suallar',
    description:
      'Protein böyrəklərə ziyandırmı, qadınlar içə bilərmi, orijinalı saxtadan necə ayırmalı, sifariş və çatdırılma necədir.',
  },
} as const

/** Заголовок вкладки: «Kataloq · ABCFORM — idman qidası, Bakı»; для главной — без первой части. */
export function pageTitle(title: string | null): string {
  const suffix = `${store.name} — idman qidası, ${store.city}`
  return title ? `${title} · ${suffix}` : suffix
}
