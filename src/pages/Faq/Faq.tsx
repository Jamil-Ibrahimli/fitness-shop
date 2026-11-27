import { Accordion } from '../../components/Accordion/Accordion'
import { Button } from '../../components/Button/Button'
import { WhatsAppIcon } from '../../components/Icons/Icons'
import { faq } from '../../data/faq'
import { store } from '../../data/store'
import { usePageMeta } from '../../lib/usePageMeta'
import { generalMessage, waLink } from '../../lib/whatsapp'
import styles from './Faq.module.css'

export function Faq() {
  usePageMeta(
    'Частые вопросы',
    'Вредит ли протеин почкам, можно ли девушкам, как отличить оригинал от подделки, как оформить заказ и доставку.',
  )

  return (
    <>
      <section className={`container ${styles.head}`}>
        <p className={`caps ${styles.kicker}`}>
          <span className={styles.accent}>Вопросы</span> · {faq.length} ответов
        </p>
        <h1 className={styles.title}>Вопросы</h1>
      </section>

      <div className={`container ${styles.layout}`}>
        <aside className={styles.side}>
          <p className={styles.sideText}>
            Про заказ, доставку и сам спортпит — коротко и без страшилок. Не нашёл свой вопрос — напиши, ответим.
          </p>
          <Button href={waLink(generalMessage)} variant="dark">
            <WhatsAppIcon size={18} />
            Спросить в WhatsApp
          </Button>
          <p className={styles.hours}>{store.hours}</p>
        </aside>

        <div className={styles.list}>
          <Accordion items={faq} />
        </div>
      </div>
    </>
  )
}
