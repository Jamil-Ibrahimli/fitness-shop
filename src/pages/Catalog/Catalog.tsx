import { useSearchParams } from 'react-router-dom'
import { Button } from '../../components/Button/Button'
import { WhatsAppIcon } from '../../components/Icons/Icons'
import { ProductCard } from '../../components/ProductCard/ProductCard'
import { StatusBadge } from '../../components/StatusBadge/StatusBadge'
import { categories, products, statusHints } from '../../data/products'
import type { CategoryId, ProductStatus } from '../../data/types'
import { usePageMeta } from '../../lib/usePageMeta'
import { generalMessage, waLink } from '../../lib/whatsapp'
import styles from './Catalog.module.css'

const statusOrder: ProductStatus[] = ['in-stock', 'preorder', 'soon']

function isCategory(value: string | null): value is CategoryId {
  return categories.some((c) => c.id === value)
}

export function Catalog() {
  usePageMeta(
    'Каталог',
    'Протеин, гейнер, креатин, BCAA, омега и аксессуары для зала. Цены в манатах, заказ в WhatsApp.',
  )

  const [params, setParams] = useSearchParams()
  const rawCat = params.get('cat')
  const activeCat: CategoryId | null = isCategory(rawCat) ? rawCat : null
  const onlyInStock = params.get('stock') === '1'

  const update = (next: { cat?: CategoryId | null; stock?: boolean }) => {
    const p = new URLSearchParams(params)
    const cat = next.cat === undefined ? activeCat : next.cat
    const stock = next.stock === undefined ? onlyInStock : next.stock
    if (cat) p.set('cat', cat)
    else p.delete('cat')
    if (stock) p.set('stock', '1')
    else p.delete('stock')
    setParams(p, { replace: true, preventScrollReset: true })
  }

  const inCategory = activeCat ? products.filter((p) => p.category === activeCat) : products
  const visible = inCategory
    .filter((p) => !onlyInStock || p.status === 'in-stock')
    // В наличии — первыми, остальной порядок как в файле данных.
    .sort((a, b) => statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status))

  const countFor = (id: CategoryId | null) =>
    products.filter((p) => (!id || p.category === id) && (!onlyInStock || p.status === 'in-stock')).length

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

      <div className={styles.filters}>
        <div className={`container ${styles.filtersInner}`}>
          <div className={styles.chips} role="group" aria-label="Категории">
            <button
              type="button"
              className={styles.chip}
              aria-pressed={activeCat === null}
              onClick={() => update({ cat: null })}
            >
              Все <span className={styles.count}>{countFor(null)}</span>
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                className={styles.chip}
                aria-pressed={activeCat === c.id}
                onClick={() => update({ cat: c.id })}
              >
                {c.label} <span className={styles.count}>{countFor(c.id)}</span>
              </button>
            ))}
          </div>

          <label className={styles.toggle}>
            <input
              type="checkbox"
              checked={onlyInStock}
              onChange={(e) => update({ stock: e.target.checked })}
            />
            <span className={styles.switch} aria-hidden="true" />
            Только в наличии
          </label>
        </div>
      </div>

      <section className="container" aria-label="Товары">
        <p className={styles.result} aria-live="polite">
          Показано: {visible.length}
        </p>

        {visible.length > 0 ? (
          <div className={styles.grid}>
            {visible.map((p) => (
              <ProductCard key={p.slug} product={p} large withShort withOrder />
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            <p className={styles.emptyTitle}>Сейчас на месте ничего нет</p>
            <p>Но почти всё можно привезти под заказ за 5–7 дней. Сними фильтр или напиши — подскажем.</p>
            <div className={styles.emptyActions}>
              <Button variant="outline" onClick={() => update({ stock: false })}>
                Показать всё
              </Button>
              <Button href={waLink(generalMessage)}>
                <WhatsAppIcon size={18} />
                Написать
              </Button>
            </div>
          </div>
        )}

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
      </section>
    </>
  )
}
