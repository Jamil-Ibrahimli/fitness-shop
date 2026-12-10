import { ProductBrowser } from '../../components/ProductBrowser/ProductBrowser'
import { StatusBadge } from '../../components/StatusBadge/StatusBadge'
import { products, statusHints } from '../../data/products'
import { store } from '../../data/store'
import type { ProductStatus } from '../../data/types'
import { usePageMeta } from '../../lib/usePageMeta'
import { generalMessage, waLink } from '../../lib/whatsapp'
import styles from './Catalog.module.css'
import { pageMeta } from '../../data/seo'

const statusOrder: ProductStatus[] = ['in-stock', 'preorder', 'soon']

export function Catalog() {
  usePageMeta(pageMeta.catalog.title, pageMeta.catalog.description)

  return (
    <>
      <section className={styles.head}>
        <div className="container">
          <p className={`caps ${styles.kicker}`}>
            <span className={styles.accent}>Kataloq</span> · {products.length} məhsul
          </p>
          <div className={styles.headGrid}>
            <h1 className={styles.title}>Kataloq</h1>
            <p className={styles.intro}>
              Hamısı orijinal, rəsmi distribyutorlardan. Nə seçəcəyinizi bilmirsinizsə —{' '}
              <a href={waLink(generalMessage)} target="_blank" rel="noopener noreferrer">
                yazın
              </a>
              <span className="desktop-only"> ({store.phoneDisplay})</span>, məqsəd və büdcəyə görə seçməyə kömək edək.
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
