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
    'Tez-tez verilən suallar',
    'Protein böyrəklərə ziyandırmı, qadınlar içə bilərmi, orijinalı saxtadan necə ayırmalı, sifariş və çatdırılma necədir.',
  )

  return (
    <>
      <section className={`container ${styles.head}`}>
        <p className={`caps ${styles.kicker}`}>
          <span className={styles.accent}>Suallar</span> · {faq.length} cavab
        </p>
        <h1 className={styles.title}>Suallar</h1>
      </section>

      <div className={`container ${styles.layout}`}>
        <aside className={styles.side}>
          <p className={styles.sideText}>
            Sifariş, çatdırılma və idman qidası haqqında — qısa və qorxutmadan. Sualınızı tapmadınızsa — yazın, cavab verək.
          </p>
          <Button href={waLink(generalMessage)} variant="dark">
            <WhatsAppIcon size={18} />
            WhatsApp-da soruşun
          </Button>
          <p className={`${styles.phone} desktop-only`}>
            və ya nömrə: <b>{store.phoneDisplay}</b>
          </p>
          <p className={styles.hours}>{store.hours}</p>
        </aside>

        <div className={styles.list}>
          <Accordion items={faq} />
        </div>
      </div>
    </>
  )
}
