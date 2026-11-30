import { ProductBrowser } from '../../components/ProductBrowser/ProductBrowser'
import { StatusBadge } from '../../components/StatusBadge/StatusBadge'
import { products, statusHints } from '../../data/products'
import type { ProductStatus } from '../../data/types'
import { usePageMeta } from '../../lib/usePageMeta'
import { generalMessage, waLink } from '../../lib/whatsapp'
import styles from './Catalog.module.css'

const statusOrder: ProductStatus[] = ['in-stock', 'preorder', 'soon']

export function Catalog() {
  usePageMeta(
    'Каталог',
    'Протеин, гейнер, креатин, BCAA, омега и аксессуары для зала. Цены в манатах, заказ в WhatsApp.',
  )

  return (
    <>
      <section className={styles.head}>
        <div className="container">
          <p className={`caps ${styles.kicker}`}>
            <span className={styles.accent}>Каталог</span> · {products.length} позиций
          </p>
          <div className={styles.headGrid}>
            <h1 className={styles.title}>Каталог</h1>
            <p className={styles.intro}>
              Всё оригинал, от официальных дистрибьюторов. Не знаешь, что выбрать, —{' '}
              <a href={waLink(generalMessage)} target="_blank" rel="noopener noreferrer">
                напиши
              </a>
              , поможем подобрать под цель и бюджет.
            </p>
          </div>
        </div>
      </section>

      <ProductBrowser />

      <div className="container">
        <dl className={styles.legend}>
          {statusOrder.map((s) => (
            <div key={s} className={styles.legendRow}>
              <dt>
                <StatusBadge status={s} />
              </dt>
              <dd>{statusHints[s]}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  )
}
